import { NextResponse } from "next/server";
import { refreshTokenSchema } from "@/lib/validation/authSchemas";
import { verifyToken, refreshAccessToken } from "@/lib/auth/jwt";
import { UserModel } from "@/models/User";
import connectToDatabase from "@/lib/mongoose";

export async function POST(req) {
  try {
    // Ensure database connection
    await connectToDatabase();
    
    const body = await req.json();
    
    // Validate input
    const validationResult = refreshTokenSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { refreshToken } = validationResult.data;
    
    // Verify refresh token
    const decoded = verifyToken(refreshToken, true);
    if (!decoded) {
      return NextResponse.json({ 
        success: false, 
        message: "Invalid refresh token" 
      }, { status: 401 });
    }
    
    // Get user data for new token
    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ 
        success: false, 
        message: "User not found" 
      }, { status: 404 });
    }
    
    // Generate new access token
    const userData = {
      email: user.email,
      role: user.account?.role || "startup"
    };
    
    const accessToken = refreshAccessToken(refreshToken, userData);
    
    if (!accessToken) {
      return NextResponse.json({ 
        success: false, 
        message: "Failed to refresh token" 
      }, { status: 500 });
    }
    
    return NextResponse.json({
      success: true,
      accessToken,
      user: {
        id: user._id.toString(),
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        image: user.profilePicture,
        role: user.account?.role || "startup"
      }
    });
  } catch (err) {
    console.error("Token refresh error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Token refresh failed", 
      error: err.message 
    }, { status: 500 });
  }
}