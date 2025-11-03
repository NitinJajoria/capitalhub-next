import { NextResponse } from "next/server";
import { z } from "zod";
import { UserModel } from "@/models/User";
import { StartUpModel } from "@/models/Startup";
import { InvestorModel } from "@/models/Investor";
import connectToDatabase from "@/lib/mongoose";
import bcrypt from "bcryptjs";

const onboardSchema = z.object({
	// Basic details
	firstName: z.string().min(1),
	lastName: z.string().min(1),
	email: z.string().email(),
	phone: z.string().optional(),
	linkedin: z.string().optional(),
	// Company details
	companyLogo: z.string().optional(),
	companyName: z.string().min(1),
	companySize: z.string().min(1),
	industry: z.string().min(1),
	stage: z.enum(["idea", "pre-revenue", "growth"]).optional(),
	website: z.string().optional(),
	country: z.string().min(1),
	// Role & avatar
	role: z.enum(["startup", "investor", "admin"]).default("startup"),
	profilePicture: z.string().nullable().optional(),
	// OAuth (optional)
	oauthProvider: z.string().optional(),
	oauthId: z.string().optional(),
});

export async function POST(req) {
	try {
		// Ensure mongoose is connected before using models
		await connectToDatabase();
		const body = await req.json();
		const parsed = onboardSchema.safeParse(body);
		if (!parsed.success) {
			return NextResponse.json(
				{
					success: false,
					message: "Validation failed",
					errors: parsed.error.errors,
				},
				{ status: 400 }
			);
		}

		const {
			firstName,
			lastName,
			email,
			phone,
			linkedin,
			companyLogo,
			companyName,
			companySize,
			industry,
			stage,
			website,
			country,
			role,
			profilePicture,
			oauthProvider,
			oauthId,
		} = parsed.data;

		const existing = await UserModel.findOne({ email });
		if (existing) {
			return NextResponse.json(
				{ success: false, message: "User with this email already exists" },
				{ status: 409 }
			);
		}

		// Hash password
		const hashedPassword = await bcrypt.hash("123456", 10);

		// 1) Create base user
		const user = await UserModel.create({
			firstName,
			lastName,
			email,
			userName: email.split("@")[0],
			mobile: phone,
			socialLinks: { linkedin, website },
			account: { role },
			profilePicture: profilePicture || undefined,
			oauthProvider,
			oauthId,
			password: hashedPassword,
		});

		// 2) Create company profile based on role
		let companyDoc = null;
		if (role === "startup") {
			companyDoc = await StartUpModel.create({
				founderId: user._id,
				company: companyName,
				logo: companyLogo || undefined,
				location: country,
				industryType: industry,
				noOfEmployees: companySize
					? Number(companySize.replace(/[^0-9]/g, "")) || undefined
					: undefined,
				stage,
				socialLinks: { website, linkedin },
				onelink:
					companyName.split(" ")[0].toLowerCase() +
					Math.random().toString(36).substring(2, 5),
			});
			await UserModel.updateOne(
				{ _id: user._id },
				{ $set: { startup: companyDoc._id, company: companyName, industry } }
			);
		} else if (role === "investor") {
			companyDoc = await InvestorModel.create({
				founderId: user._id,
				company: companyName,
				logo: companyLogo || undefined,
				location: country,
				industry,
				noOfEmployees: companySize
					? Number(companySize.replace(/[^0-9]/g, "")) || undefined
					: undefined,
				stage,
				socialLinks: { website, linkedin },
				onelink:
					companyName.split(" ")[0].toLowerCase() +
					Math.random().toString(36).substring(2, 5),
			});
			await UserModel.updateOne(
				{ _id: user._id },
				{ $set: { investor: companyDoc._id, company: companyName, industry } }
			);
		}

		// 3) Send onboarding email (best-effort)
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
					subject: "Welcome to CapitalHub",
					html: `
          <div style="font-family: Arial, sans-serif;">
            <h2>Welcome, ${firstName}!</h2>
            <p>Your ${
							role === "startup" ? "startup" : "investor"
						} profile <strong>${companyName}</strong> has been created.</p>
						<p>Your default password is <strong>123456</strong>. Please log in and change it immediately.</p>
            <p>We're excited to have you onboard. You can now log in and start exploring.</p>
            <p>Regards,<br/>The CapitalHub Team</p>
          </div>`,
				});
			}
		} catch (mailErr) {
			console.error("Failed to send onboarding email:", mailErr);
		}

		return NextResponse.json({
			success: true,
			message: "Registration successful",
			user: {
				id: user._id.toString(),
				name: `${firstName} ${lastName}`,
				email,
				image: user.profilePicture,
				role: role || "startup",
				startupId: companyDoc?._id?.toString() || null,
			},
		});
	} catch (err) {
		console.error("Onboard registration error:", err);
		return NextResponse.json(
			{ success: false, message: "Registration failed", error: err.message },
			{ status: 500 }
		);
	}
}
