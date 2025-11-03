import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { UserModel } from "@/models/User";

function generateCode() {
	return Math.floor(100000 + Math.random() * 900000).toString();
}

// Create OTP email HTML
// const emailContent = ;

export async function POST(req) {
	try {
		const { email } = await req.json();
		if (!email) {
			return NextResponse.json(
				{ success: false, message: "Email is required" },
				{ status: 400 }
			);
		}

		// const existing = await UserModel.findOne({ email });
		// if (existing) {
		// 	return NextResponse.json(
		// 		{ success: false, message: "Email already in use" },
		// 		{ status: 409 }
		// 	);
		// }

		const code = generateCode();
		const expires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

		const db = (await clientPromise).db();
		await db
			.collection("emailOtps")
			.updateOne(
				{ email },
				{ $set: { email, code, expires } },
				{ upsert: true }
			);

		// Attempt to send email via nodemailer; fallback to console in dev
		let sent = false;
		try {
			const nodemailer = await import("nodemailer").catch(() => null);
			if (nodemailer && process.env.EMAIL_USER) {
				const transporter = nodemailer.createTransport({
					service: "gmail",
					auth: {
						user: process.env.EMAIL_USER,
						pass: process.env.EMAIL_PASSWORD,
					},
				});

				const from = process.env.EMAIL_USER || "no-reply@capitalhub.app";
				await transporter.sendMail({
					from,
					to: email,
					subject: "Your CapitalHub verification code",
					text: "Email Verification OTP - CapitalHub",
					html: `
	<!DOCTYPE html>
	<html>
	<head>
		<meta charset="UTF-8">
		<meta name="viewport" content="width=device-width, initial-scale=1.0">
	</head>
	<body style="margin: 0; padding: 0; font-family: Arial, sans-serif;">
		<div style="max-width: 600px; margin: 0 auto; padding: 20px;">
			<h2 style="color: #28a745; margin-bottom: 20px;">Email Verification</h2>
			<p style="color: #333; font-size: 16px; line-height: 1.5;">
				Your One-Time Password (OTP) for email verification is:
			</p>
			
			<div style="background-color: #f8f9fa; padding: 30px 20px; border-radius: 8px; margin: 30px 0; text-align: center; border: 2px solid #e9ecef;">
				<h1 style="color: #333; font-size: 36px; letter-spacing: 8px; margin: 0; font-weight: bold;">${code}</h1>
			</div>

			<p style="color: #666; font-size: 14px; line-height: 1.5;">
				⏱️ This OTP will expire in <strong>10 minutes</strong>.
			</p>
			<p style="color: #666; font-size: 14px; line-height: 1.5;">
				🔒 If you didn't request this verification, please ignore this email.
			</p>
			
			<hr style="border: none; border-top: 1px solid #e9ecef; margin: 30px 0;">
			
			<p style="color: #333; font-size: 14px;">
				Best regards,<br>
				<strong>The CapitalHub Team</strong>
			</p>
		</div>
	</body>
	</html>
	`,
				});
				sent = true;
			}
		} catch (err) {
			console.error("Failed to send OTP email:", err);
		}

		return NextResponse.json({
			success: true,
			message: sent ? "OTP sent to email" : "OTP generated",
			...(process.env.NODE_ENV === "development" && { code }),
		});
	} catch (err) {
		console.error("Email OTP request error:", err);
		return NextResponse.json(
			{ success: false, message: "Failed to request OTP" },
			{ status: 500 }
		);
	}
}
