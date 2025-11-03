import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { UserModel } from "@/models/User";
import connectToDatabase from "@/lib/mongoose";
import { registerSchema } from "@/lib/validation/authSchemas";
import { generateTokens } from "@/lib/auth/jwt";

export async function POST(req) {
  try {
    // Ensure database connection
    await connectToDatabase();
    
    const body = await req.json();
    
    // Validate input
    const validationResult = registerSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { firstName, lastName, email, password } = validationResult.data;
    
    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ 
        success: false, 
        message: "User with this email already exists" 
      }, { status: 409 });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create user
    const user = await UserModel.create({
      firstName,
      lastName,
      email,
      userName: email.split("@")[0],
      password: hashedPassword,
      account: { role: "startup" }, // Default role
    });
    
    // Generate JWT tokens for mobile
    const tokens = generateTokens({ 
      id: user._id.toString(), 
      email: user.email, 
      role: user.account?.role || "startup" 
    });
    
    return NextResponse.json({
      success: true,
      message: "Registration successful",
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user._id.toString(),
        name: `${firstName} ${lastName}`,
        email,
        role: user.account?.role || "startup"
      }
    });
  } catch (err) {
    console.error("Registration error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Registration failed", 
      error: err.message 
    }, { status: 500 });
  }
}