import { NextResponse } from "next/server";
import { UserModel } from "@/models/User";
import { resetPasswordSchema } from "@/lib/validation/authSchemas";
import crypto from "crypto";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const body = await req.json();
    
    // Validate input
    const validationResult = resetPasswordSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { email } = validationResult.data;
    
    // Find user
    const user = await UserModel.findOne({ email });
    if (!user) {
      // For security reasons, don't reveal that the email doesn't exist
      return NextResponse.json({ 
        success: true, 
        message: "If your email is registered, you will receive a password reset link" 
      });
    }
    
    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenExpiry = Date.now() + 3600000; // 1 hour
    
    // Store reset token in database
    const db = (await clientPromise).db();
    await db.collection("passwordResets").updateOne(
      { userId: user._id.toString() },
      { 
        $set: {
          token: resetToken,
          expires: resetTokenExpiry,
          userId: user._id.toString()
        }
      },
      { upsert: true }
    );
    
    // In a real application, you would send an email with the reset link
    // For this example, we'll just return the token
    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`;
    
    // TODO: Send email with reset link
    console.log(`Password reset link: ${resetUrl}`);
    
    return NextResponse.json({
      success: true,
      message: "If your email is registered, you will receive a password reset link",
      // Only include this in development for testing
      ...(process.env.NODE_ENV === "development" && { resetUrl })
    });
  } catch (err) {
    console.error("Password reset error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to process password reset", 
      error: err.message 
    }, { status: 500 });
  }
}