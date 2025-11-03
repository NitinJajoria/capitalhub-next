import { NextResponse } from "next/server";
import { UserModel } from "@/models/User";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const body = await req.json();
    const { token } = body;
    
    if (!token) {
      return NextResponse.json({ 
        success: false, 
        message: "Verification token is required" 
      }, { status: 400 });
    }
    
    // Find verification token in database
    const db = (await clientPromise).db();
    const verificationRecord = await db.collection("verificationTokens").findOne({
      token,
      expires: { $gt: new Date() }
    });
    
    if (!verificationRecord) {
      return NextResponse.json({ 
        success: false, 
        message: "Invalid or expired verification token" 
      }, { status: 400 });
    }
    
    // Update user as verified
    const user = await UserModel.findById(verificationRecord.userId);
    if (!user) {
      return NextResponse.json({ 
        success: false, 
        message: "User not found" 
      }, { status: 404 });
    }
    
    // Mark user as verified
    await UserModel.findByIdAndUpdate(user._id, {
      emailVerified: new Date()
    });
    
    // Delete the used token
    await db.collection("verificationTokens").deleteOne({ _id: verificationRecord._id });
    
    return NextResponse.json({
      success: true,
      message: "Email verified successfully"
    });
  } catch (err) {
    console.error("Email verification error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to verify email", 
      error: err.message 
    }, { status: 500 });
  }
}