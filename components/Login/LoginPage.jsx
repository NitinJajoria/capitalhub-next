"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginSchema } from "@/lib/validation/authSchemas";
import { useLogin } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";
import LeftPanel from "@/components/Login/components/LeftPanel.jsx";
import RightPanel from "@/components/Login/components/RightPanel.jsx";
import OTPHandler from "@/components/Login/components/OTPHandler.jsx";

export default function LoginPage({ isMobile = false }) {
	// OTP verification state
	const [showVerification, setShowVerification] = useState(false);
	const [orderId, setOrderId] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [userType, setUserType] = useState("startup");
	const [authError, setAuthError] = useState("");

	const router = useRouter();
	const { setAuth } = useAuthStore();
	const { mutate: login, isPending: isLoggingIn } = useLogin();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	// Handle OTP sent callback
	const handleOTPSent = (newOrderId, newPhoneNumber, newUserType) => {
		setOrderId(newOrderId);
		setPhoneNumber(newPhoneNumber);
		setUserType(newUserType);
		setShowVerification(true);
	};

	const onSubmit = async (data) => {
		setAuthError("");

		try {
			if (isMobile) {
				// Mobile flow using JWT
				login(
					{ identifier: data.email, password: data.password, isMobile: true },
					{
						onSuccess: (data) => {
							if (data.token && data.user) {
								setAuth(data.token, data.user);
								const role = data.user.account?.role || data.user.role;
								let redirectPath;
								
								switch (role) {
									case "investor":
										redirectPath = "/investor/home";
										break;
									case "admin":
										redirectPath = "/admin/dashboard";
										break;
									case "startup":
									default:
										redirectPath = "/startup/home";
										break;
								}
								
								router.push(redirectPath);
							}
						},
						onError: (error) => {
							setAuthError(error.message || "Login failed");
						},
					}
				);
			} else {
				// Web flow using NextAuth
				const result = await signIn("credentials", {
					redirect: false,
					identifier: data.email,
					password: data.password,
				});

				if (result.error) {
					setAuthError(result.error);
				} else {
					// Redirect to check-user-type page which will handle user data fetching and store population
					router.push("/auth/check-user-type");
				}
			}
		} catch (error) {
			setAuthError(error.message || "An unexpected error occurred");
		}
	};

	const handleGoogleSignIn = async () => {
		if (isMobile) {
			// This would be handled in the mobile app
			alert("Google Sign In should be implemented in the mobile app");
		} else {
			await signIn("google", { callbackUrl: "/auth/check-user-type" });
		}
	};

	return (
		<div className="min-h-screen flex flex-col">
			<main className="flex-1 flex items-center justify-center relative">
				{/* Login Form */}
				<motion.div
					className="w-full max-w-6xl grid md:grid-cols-2 gap-8 rounded-xl overflow-hidden shadow-lg"
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5 }}
				>
					<LeftPanel userType={userType} />
					<RightPanel
						onOTPSent={handleOTPSent}
						onSubmit={handleSubmit(onSubmit)}
						register={register}
						errors={errors}
						authError={authError}
						isLoggingIn={isLoggingIn}
						handleGoogleSignIn={handleGoogleSignIn}
					/>
				</motion.div>
			</main>

			<OTPHandler
				isOpen={showVerification}
				onClose={() => setShowVerification(false)}
				orderId={orderId}
				phoneNumber={phoneNumber}
				userType={userType}
			/>
		</div>
	);
}
