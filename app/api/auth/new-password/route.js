import { NextResponse } from "next/server";
import { UserModel } from "@/models/User";
import { newPasswordSchema } from "@/lib/validation/authSchemas";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const body = await req.json();
    
    // Validate input
    const validationResult = newPasswordSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ 
        success: false, 
        message: "Validation failed", 
        errors: validationResult.error.errors 
      }, { status: 400 });
    }
    
    const { token, password } = validationResult.data;
    
    // Find reset token in database
    const db = (await clientPromise).db();
    const resetRecord = await db.collection("passwordResets").findOne({
      token,
      expires: { $gt: Date.now() }
    });
    
    if (!resetRecord) {
      return NextResponse.json({ 
        success: false, 
        message: "Invalid or expired reset token" 
      }, { status: 400 });
    }
    
    // Find user
    const user = await UserModel.findById(resetRecord.userId);
    if (!user) {
      return NextResponse.json({ 
        success: false, 
        message: "User not found" 
      }, { status: 404 });
    }
    
    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Update user password
    await UserModel.findByIdAndUpdate(user._id, {
      password: hashedPassword
    });
    
    // Delete the used token
    await db.collection("passwordResets").deleteOne({ _id: resetRecord._id });
    
    return NextResponse.json({
      success: true,
      message: "Password updated successfully"
    });
  } catch (err) {
    console.error("Password reset error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to reset password", 
      error: err.message 
    }, { status: 500 });
  }
}