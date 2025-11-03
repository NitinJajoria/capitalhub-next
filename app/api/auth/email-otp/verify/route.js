import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const { email, code } = await req.json();
    if (!email || !code) {
      return NextResponse.json({ success: false, message: "Email and code are required" }, { status: 400 });
    }

    const db = (await clientPromise).db();
    const otp = await db.collection("emailOtps").findOne({ email });

    if (!otp) {
      return NextResponse.json({ success: false, message: "No OTP found" }, { status: 404 });
    }

    if (otp.code !== code) {
      return NextResponse.json({ success: false, message: "Invalid code" }, { status: 400 });
    }

    if (new Date(otp.expires) < new Date()) {
      return NextResponse.json({ success: false, message: "OTP expired" }, { status: 400 });
    }

    // Clean up OTP after successful verification
    await db.collection("emailOtps").deleteOne({ _id: otp._id });

    return NextResponse.json({ success: true, message: "Email verified" });
  } catch (err) {
    console.error("Email OTP verify error:", err);
    return NextResponse.json({ success: false, message: "Failed to verify OTP" }, { status: 500 });
  }
}