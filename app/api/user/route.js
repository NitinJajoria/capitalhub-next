import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/nextAuthOptions";
import { UserModel } from "@/models/User";
import connectToDatabase from "@/lib/mongoose";

export async function GET(req) {
  try {
    // Ensure database connection
    await connectToDatabase();
    
    // Get session from NextAuth
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ 
        success: false, 
        message: "Unauthorized - No session found" 
      }, { status: 401 });
    }

    // Get user data from database
    const user = await UserModel.findById(session.user.id);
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
        role: user.account?.role || "startup",
        account: user.account,
        bio: user.bio,
        company: user.company,
        designation: user.designation,
        location: user.location,
        phone: user.phone,
        socialLinks: user.socialLinks,
        skills: user.skills,
        interests: user.interests,
        experience: user.experience,
        education: user.education,
        achievements: user.achievements,
        subscription: user.subscription,
        preferences: user.preferences,
        lastActive: user.lastActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (err) {
    console.error("User fetch error:", err);
    return NextResponse.json({ 
      success: false, 
      message: "Failed to fetch user data", 
      error: err.message 
    }, { status: 500 });
  }
}