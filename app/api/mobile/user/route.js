import { NextResponse } from "next/server";
import { UserModel } from "@/models/User";
import { verifyToken } from "@/lib/auth/jwt";
import connectToDatabase from "@/lib/mongoose";

export async function GET(req) {
  try {
    // Ensure database connection
    await connectToDatabase();
    
    // Get authorization header
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ 
        success: false, 
        message: "Authorization header required" 
      }, { status: 401 });
    }
    
    const token = authHeader.split(" ")[1];
    
    // Verify token
    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ 
        success: false, 
        message: "Invalid token" 
      }, { status: 401 });
    }
    
    // Get user data
    const user = await UserModel.findById(decoded.id);
    if (!user) {
      return NextResponse.json({ 
        success: false, 
        message: "User not found" 
      }, { status: 404 });
    }
    
    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userName: user.userName,
        profilePicture: user.profilePicture,
        role: user.account?.role || "startup"
      }
    });
  } catch (err) {
    console.error("User fetch error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to fetch user", 
      error: err.message 
    }, { status: 500 });
  }
}