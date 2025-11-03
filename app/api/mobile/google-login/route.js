import { NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";
import clientPromise from "@/lib/mongodb";
import { UserModel } from "@/models/User";
import connectToDatabase from "@/lib/mongoose";
import { generateTokens } from "@/lib/auth/jwt";
import { googleLoginSchema } from "@/lib/validation/authSchemas";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function POST(req) {
  try {
    // Ensure database connection
    await connectToDatabase();
    
    const body = await req.json();
    
    // Validate input
    const validationResult = googleLoginSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { idToken, accessToken, refreshToken } = validationResult.data;

    // Verify Google token
    let payload;
    if (idToken) {
      const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      payload = ticket.getPayload();
    } else if (accessToken) {
      // Verify access token by fetching user info
      const response = await fetch(
        `https://www.googleapis.com/oauth2/v3/userinfo?access_token=${accessToken}`
      );
      if (!response.ok) {
        throw new Error("Failed to verify access token");
      }
      payload = await response.json();
    } else {
      return NextResponse.json({ 
        success: false, 
        message: "Either idToken or accessToken must be provided" 
      }, { status: 400 });
    }

    const email = payload.email;
    const name = payload.name || `${payload.given_name} ${payload.family_name}`;
    const image = payload.picture;
    const googleId = payload.sub;

    // Find or create user
    const db = (await clientPromise).db();
    let user = await UserModel.findOne({ email });
    
    if (!user) {
      // Split name into first and last name
      const nameParts = name.split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";
      
      user = await UserModel.create({
        firstName,
        lastName,
        email,
        userName: email.split("@")[0],
        profilePicture: image,
        account: { role: "startup" }, // Default role
      });
    }

    // Store Google tokens in NextAuth "accounts" collection
    const account = await db.collection("accounts").findOne({
      provider: "google",
      userId: user._id.toString(),
    });

    const expiresAt = Math.floor(Date.now() / 1000) + 3600; // 1 hour default

    if (account) {
      await db.collection("accounts").updateOne(
        { _id: account._id },
        {
          $set: {
            access_token: accessToken,
            refresh_token: refreshToken,
            expires_at: expiresAt,
            provider: "google",
            providerAccountId: googleId,
          },
        }
      );
    } else {
      await db.collection("accounts").insertOne({
        userId: user._id.toString(),
        provider: "google",
        providerAccountId: googleId,
        access_token: accessToken,
        refresh_token: refreshToken,
        expires_at: expiresAt,
      });
    }

    // Create JWT for Flutter session
    const tokens = generateTokens({ 
      id: user._id.toString(), 
      email: user.email, 
      role: user.account?.role || "startup" 
    });

    return NextResponse.json({
      success: true,
      message: "Login successful",
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user._id.toString(),
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        image: user.profilePicture,
        role: user.account?.role || "startup"
      },
    });
  } catch (err) {
    console.error("Google login error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Login failed", 
      error: err.message 
    }, { status: 401 });
  }
}