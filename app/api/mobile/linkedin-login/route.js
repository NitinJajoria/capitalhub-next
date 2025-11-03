import { NextResponse } from "next/server";
import { UserModel } from "@/models/User";
import connectToDatabase from "@/lib/mongoose";
import { generateTokens } from "@/lib/auth/jwt";
import { linkedinLoginSchema } from "@/lib/validation/authSchemas";

export async function POST(req) {
  try {
    // Ensure database connection
    await connectToDatabase();
    
    const body = await req.json();
    
    // Validate input
    const validationResult = linkedinLoginSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { code, accessToken: providedAccessToken } = validationResult.data;
    
    let accessToken = providedAccessToken;
    let userInfo;
    
    // If code is provided, exchange it for an access token
    if (code && !accessToken) {
      const tokenResponse = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          grant_type: "authorization_code",
          code,
          redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
          client_id: process.env.LINKEDIN_CLIENT_ID,
          client_secret: process.env.LINKEDIN_CLIENT_SECRET,
        }),
      });
      
      if (!tokenResponse.ok) {
        throw new Error("Failed to exchange code for token");
      }
      
      const tokenData = await tokenResponse.json();
      accessToken = tokenData.access_token;
    }
    
    if (!accessToken) {
      return NextResponse.json({ 
        success: false, 
        message: "No access token available" 
      }, { status: 400 });
    }
    
    // Fetch user profile from LinkedIn
    const profileResponse = await fetch("https://api.linkedin.com/v2/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    
    if (!profileResponse.ok) {
      throw new Error("Failed to fetch LinkedIn profile");
    }
    
    const profileData = await profileResponse.json();
    
    // Fetch email address
    const emailResponse = await fetch("https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    
    if (!emailResponse.ok) {
      throw new Error("Failed to fetch LinkedIn email");
    }
    
    const emailData = await emailResponse.json();
    const email = emailData.elements[0]["handle~"].emailAddress;
    
    // Find or create user
    const db = (await clientPromise).db();
    let user = await UserModel.findOne({ email });
    
    if (!user) {
      user = await UserModel.create({
        firstName: profileData.localizedFirstName,
        lastName: profileData.localizedLastName,
        email,
        userName: email.split("@")[0],
        account: { role: "startup" }, // Default role
      });
    }
    
    // Store LinkedIn tokens in NextAuth "accounts" collection
    const account = await db.collection("accounts").findOne({
      provider: "linkedin",
      userId: user._id.toString(),
    });
    
    const expiresAt = Math.floor(Date.now() / 1000) + 3600; // 1 hour default
    
    if (account) {
      await db.collection("accounts").updateOne(
        { _id: account._id },
        {
          $set: {
            access_token: accessToken,
            expires_at: expiresAt,
            provider: "linkedin",
            providerAccountId: profileData.id,
          },
        }
      );
    } else {
      await db.collection("accounts").insertOne({
        userId: user._id.toString(),
        provider: "linkedin",
        providerAccountId: profileData.id,
        access_token: accessToken,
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
    console.error("LinkedIn login error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Login failed", 
      error: err.message 
    }, { status: 401 });
  }
}