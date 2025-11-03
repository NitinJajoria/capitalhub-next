import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { UserModel } from "@/models/User";
import connectToDatabase from "@/lib/mongoose";
import { loginSchema } from "@/lib/validation/authSchemas";
import { generateTokens } from "@/lib/auth/jwt";

export async function POST(req) {
  try {
    await connectToDatabase();
    const body = await req.json();
    
    // Validate input
    const validationResult = loginSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { email, password } = validationResult.data;
    
    // Find user
    const user = await UserModel.findOne({ email });
    if (!user) {
      return NextResponse.json({ 
        success: false, 
        message: "Invalid email or password" 
      }, { status: 401 });
    }
    
    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json({ 
        success: false, 
        message: "Invalid email or password" 
      }, { status: 401 });
    }
    
    // Generate JWT tokens for mobile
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
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Login failed", 
      error: err.message 
    }, { status: 500 });
  }
}