"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

// Components
import OTPVerificationPopup from "@/components/Popup/OTPVerificationPopup";

// RTK Query hooks
import {
	useSendOtpMutation,
	useVerifyOtpMutation,
	useLoginMutation,
} from "@/redux/api/authApi";

// Redux actions
import { setUser } from "@/redux/slices/authSlice";

// Images
import LoginRocket from "@/public/Images/login/LoginRocket.png";
import otpBanner from "@/public/Images/login/LoginRocket.png";

export default function LoginPage() {
	const dispatch = useDispatch();
	const router = useRouter();

	// RTK Query mutations
	const [sendOtp, { isLoading: isOtpSending }] = useSendOtpMutation();
	const [verifyOtp, { isLoading: isOtpVerifying }] = useVerifyOtpMutation();
	const [login, { isLoading: isLoggingIn }] = useLoginMutation();

	// State for form controls
	const [userType, setUserType] = useState("startup");
	const [loginMethod, setLoginMethod] = useState("email"); // email or mobile
	const [inputValues, setInputValues] = useState({
		usernameOrEmail: "",
		password: "",
		phoneNumber: "",
	});

	// OTP verification
	const [showVerification, setShowVerification] = useState(false);
	const [orderId, setOrderId] = useState("");

	// Handle input changes
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setInputValues((prev) => ({ ...prev, [name]: value }));
	};

	// Handle form submission
	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			if (loginMethod === "mobile") {
				// Mobile login with OTP
				const response = await sendOtp(
					"+91" + inputValues.phoneNumber
				).unwrap();

				if (response?.orderId) {
					toast.success("OTP sent successfully!");
					setOrderId(response.orderId);
					setShowVerification(true);
				} else {
					toast.error("Failed to send OTP. Try again later.");
				}
			} else {
				// Email/username login
				const response = await login({
					phoneNumber: inputValues.usernameOrEmail,
					password: inputValues.password,
					userType: userType,
				}).unwrap();

				if (response?.token && response?.user) {
					toast.success("Login successful!");

					// Store token in localStorage
					localStorage.setItem("accessToken", response.token);
					localStorage.setItem("isLoggedIn", "true");
					localStorage.setItem("userType", userType);
					// localStorage.setItem("user", response.user);

					// Handle visit count for onboarding/tutorial flows
					const userVisitCount = localStorage.getItem("userVisit");
					localStorage.setItem("userVisit", userVisitCount ? "2" : "1");

					// Update Redux state with user and token
					dispatch(setUser({ ...response.user, token: response.token }));

					// Redirect based on user type
					router.push(
						response.user.isInvestor === "true"
							? "/investor/home"
							: "/startup/home"
					);
				} else {
					toast.error("Login failed. Please try again.");
				}
			}
		} catch (error) {
			console.error("Login error:", error);
			const errorMessage =
				error?.data?.message || "An error occurred. Please try again.";
			toast.error(errorMessage);
		}
	};

	// Handle OTP verification
	const handleVerify = async (otp) => {
		try {
			const response = await verifyOtp({
				otp: otp,
				orderId,
				phoneNumber: `+91${inputValues.phoneNumber}`,
			}).unwrap();

			if (response?.isOTPVerified && response?.token && response?.user) {
				const user = response.user;

				// Store token and login status
				localStorage.setItem("accessToken", response.token);
				localStorage.setItem("isLoggedIn", "true");
				localStorage.setItem("userType", userType);
				// localStorage.setItem("user", response.user);

				// Handle visit count for onboarding/tutorial flows
				const userVisitCount = localStorage.getItem("userVisit");
				localStorage.setItem("userVisit", userVisitCount ? "2" : "1");

				// Update Redux state with user and token
				dispatch(setUser({ ...user, token: response.token }));

				toast.success("Login successful!");

				// Redirect based on user type
				router.push(user.isInvestor === "true" ? "/investor/home" : "/startup/home");

				setShowVerification(false);
			} else {
				throw new Error("Invalid OTP. Please try again.");
			}
		} catch (error) {
			console.error("OTP verification error:", error);
			const errorMessage =
				error?.data?.message || "Verification failed. Please try again.";
			toast.error(errorMessage);
			throw error;
		}
	};

	// Resend OTP
	const handleResendOTP = async () => {
		try {
			const response = await sendOtp("+91" + inputValues.phoneNumber).unwrap();

			if (response?.orderId) {
				setOrderId(response.orderId);
				toast.success("OTP resent successfully!");
			} else {
				toast.error("Failed to resend OTP. Try again later.");
			}
		} catch (error) {
			console.error("Resend OTP error:", error);
			const errorMessage =
				error?.data?.message || "Error sending OTP. Please try again.";
			toast.error(errorMessage);
		}
	};

	// Determine loading state
	const loading = isOtpSending || isOtpVerifying || isLoggingIn;

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				delayChildren: 0.2,
			},
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 100 },
		},
	};

	const floatingCircles = [
		{ size: 40, top: "10%", left: "15%", delay: 0 },
		{ size: 30, top: "20%", left: "80%", delay: 1.5 },
		{ size: 50, top: "60%", left: "20%", delay: 0.8 },
		{ size: 25, top: "70%", left: "75%", delay: 2 },
	];

	return (
		<div className="min-h-screen flex flex-col mt-20">
			<header className="p-4 pl-14 flex justify-between items-center">
				<Link href="/" className="flex items-center text-primary">
					<ArrowLeft className="mr-2 h-5 w-5" />
					<span>Back</span>
				</Link>
			</header>

			<main className="flex-1 flex items-center justify-center p-4 md:p-8 md:pt-0">
				<motion.div
					className="w-full max-w-6xl grid md:grid-cols-2 gap-8 rounded-xl overflow-hidden shadow-lg"
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5 }}
				>
					{/* Left Panel */}
					<motion.div
						className="bg-pink-50 dark:bg-slate-800 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						{/* Floating circles */}
						{floatingCircles.map((circle, index) => (
							<motion.div
								key={index}
								className="absolute rounded-full bg-orange-400 dark:bg-orange-500 opacity-20"
								style={{
									width: circle.size,
									height: circle.size,
									top: circle.top,
									left: circle.left,
								}}
								animate={{
									y: [0, -20, 0],
									x: [0, 10, 0],
								}}
								transition={{
									duration: 5,
									delay: circle.delay,
									repeat: Number.POSITIVE_INFINITY,
									repeatType: "reverse",
								}}
							/>
						))}

						<motion.div variants={itemVariants} className="relative z-10 mb-8">
							<Image
								src={LoginRocket}
								alt="Login illustration"
								width={400}
								height={300}
								className="w-full max-w-md h-auto"
							/>
						</motion.div>

						<motion.div variants={itemVariants} className="relative z-10">
							<h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
								New Here?
							</h2>
							<p className="text-slate-600 dark:text-slate-300 mb-6">
								Create a account here
							</p>

							<Link href="/signup">
								<Button
									className={cn(
										"h-10 px-8 rounded-full",
										userType === "startup"
											? "bg-orange-500 hover:bg-orange-600 text-white"
											: "bg-lime-500 hover:bg-lime-600"
									)}
								>
									Create account
								</Button>
							</Link>
						</motion.div>
					</motion.div>

					{/* Right Panel */}
					<motion.div
						className="bg-white dark:bg-slate-900 p-8 flex flex-col"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						<motion.h1
							variants={itemVariants}
							className="text-center text-3xl font-bold text-slate-800 dark:text-white mb-6"
						>
							Login to your account
						</motion.h1>

						<motion.div variants={itemVariants} className="mb-6">
							<Tabs
								defaultValue="startup"
								value={userType}
								onValueChange={setUserType}
								className="w-full"
							>
								<TabsList className="grid w-full grid-cols-2 gap-4 mb-8 rounded-full">
									<TabsTrigger
										value="startup"
										className="data-[state=active]:bg-orange-500 data-[state=active]:text-white dark:data-[state=active]:bg-orange-500 rounded-full"
									>
										Start Up
									</TabsTrigger>
									<TabsTrigger
										value="investor"
										className="data-[state=active]:bg-lime-400 data-[state=active]:text-slate-800 dark:data-[state=active]:bg-lime-400 rounded-full"
									>
										Investor
									</TabsTrigger>
								</TabsList>
							</Tabs>
						</motion.div>

						<motion.div variants={itemVariants} className="mb-6">
							<p className="text-center text-slate-600 dark:text-slate-400 mb-4">
								Login using social networks
							</p>

							<div className="flex justify-center gap-4 mb-6">
								<motion.button
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700"
								>
									<svg width="24" height="24" viewBox="0 0 24 24">
										<path
											d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
											fill="#4285F4"
										/>
										<path
											d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
											fill="#34A853"
										/>
										<path
											d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
											fill="#FBBC05"
										/>
										<path
											d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
											fill="#EA4335"
										/>
										<path d="M1 1h22v22H1z" fill="none" />
									</svg>
								</motion.button>
							</div>

							<div className="flex items-center my-6">
								<div className="flex-1 border-t border-slate-200 dark:border-slate-700"></div>
								<span className="px-4 text-sm text-slate-500 dark:text-slate-400">
									Or
								</span>
								<div className="flex-1 border-t border-slate-200 dark:border-slate-700"></div>
							</div>

							<div className="flex justify-center mb-6">
								<Button
									variant="outline"
									className={cn(
										"mr-2 rounded-full",
										loginMethod === "email" && "bg-slate-100 dark:bg-slate-800"
									)}
									onClick={() => setLoginMethod("email")}
								>
									Use Username/Email
								</Button>
								<Button
									variant="outline"
									className={cn(
										"rounded-full",
										loginMethod === "mobile" && "bg-slate-100 dark:bg-slate-800"
									)}
									onClick={() => setLoginMethod("mobile")}
								>
									Use Mobile Number
								</Button>
							</div>
						</motion.div>

						<motion.form variants={itemVariants} onSubmit={handleSubmit}>
							{loginMethod === "email" ? (
								<>
									<div className="mb-4">
										<Input
											type="text"
											name="usernameOrEmail"
											placeholder="Username or Email"
											value={inputValues.usernameOrEmail}
											onChange={handleInputChange}
											className="bg-slate-100 dark:bg-slate-800 border-none h-12"
											required
										/>
									</div>
									<div className="mb-6">
										<Input
											type="password"
											name="password"
											placeholder="Password"
											value={inputValues.password}
											onChange={handleInputChange}
											className="bg-slate-100 dark:bg-slate-800 border-none h-12"
											required
										/>
									</div>
								</>
							) : (
								<div className="mb-6">
									<div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-md h-12 px-3 mb-6">
										<div className="flex items-center mr-2">
											<span className="ml-2 text-slate-600 dark:text-slate-400">
												+91
											</span>
										</div>
										<Input
											type="tel"
											name="phoneNumber"
											placeholder="Mobile Number"
											value={inputValues.phoneNumber}
											onChange={handleInputChange}
											className="bg-transparent border-none h-full focus-visible:ring-0 focus-visible:ring-offset-0"
											required
										/>
									</div>
								</div>
							)}

							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center space-x-2">
									<Checkbox id="stay-signed" />
									<label
										htmlFor="stay-signed"
										className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-600 dark:text-slate-400"
									>
										Stay signed in
									</label>
								</div>

								{loginMethod === "email" && (
									<Link
										href="/forgot-password"
										className="text-sm text-blue-500 hover:underline"
									>
										Forgot Password?
									</Link>
								)}
							</div>

							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className="flex justify-center"
							>
								<Button
									type="submit"
									disabled={loading}
									className={cn(
										"w-[150px] py-2 px-8 h-10 rounded-full ",
										userType === "startup"
											? "text-white bg-orange-500 hover:bg-orange-600"
											: "bg-lime-500 hover:bg-lime-600"
									)}
								>
									{loading
										? "Processing..."
										: loginMethod === "email"
										? "Login"
										: "Send OTP"}
								</Button>
							</motion.div>
						</motion.form>
					</motion.div>
				</motion.div>
			</main>

			{/* OTP Verification Popup */}
			<OTPVerificationPopup
				isOpen={showVerification}
				onClose={() => setShowVerification(false)}
				onVerify={handleVerify}
				phoneNumber={inputValues.phoneNumber}
				onResendOTP={handleResendOTP}
				onChangePhone={() => setShowVerification(false)}
				verificationImage={otpBanner}
			/>
		</div>
	);
}
