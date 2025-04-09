"use client";

import { useState, useRef } from "react";
import { ArrowLeft, Upload } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";

// Components
import OTPVerificationPopup from "@/components/Popup/OTPVerificationPopup";

// Services
import {
	sendOTP,
	verifyOTP,
	googleRegisterApi,
	getUserByPhoneNumber,
} from "@/lib/Services/user";

// Redux
import { loginSuccess } from "@/store/features/user/userSlice";

// Images
import Avatar1 from "../../public/Images/avatars/image-1.png";
import Avatar2 from "../../public/Images/avatars/image-2.png";
import Avatar3 from "../../public/Images/avatars/image-3.png";
import Avatar4 from "../../public/Images/avatars/image-4.png";
import Avatar5 from "../../public/Images/avatars/image.png";
import otpBanner from "../../public/Images/otpBanner.png";

// Avatar images
const avatars = [Avatar1, Avatar2, Avatar3, Avatar4, Avatar5];

export default function SignupPage() {
	const [selectedAvatar, setSelectedAvatar] = useState(0);
	const [customAvatar, setCustomAvatar] = useState(null);
	const [userType, setUserType] = useState("startup");
	const [showVerification, setShowVerification] = useState(false);
	const [phoneNumber, setPhoneNumber] = useState("");
	const [orderId, setOrderId] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [formDetails, setFormDetails] = useState({});
	const [inputValues, setInputValues] = useState({ phoneNumber: "" });

	const fileInputRef = useRef(null);
	const router = useRouter();
	const dispatch = useDispatch();

	// Handle custom avatar upload
	const handleAvatarUpload = (e) => {
		const file = e.target.files[0];
		if (!file) return;

		// Check file type
		if (!file.type.match("image.*")) {
			toast.error("Please select an image file");
			return;
		}

		// Check file size (limit to 2MB)
		if (file.size > 2 * 1024 * 1024) {
			toast.error("Image size should be less than 2MB");
			return;
		}

		const reader = new FileReader();
		reader.onload = (e) => {
			setCustomAvatar(e.target.result);
			// Set selectedAvatar to -1 to indicate custom avatar
			setSelectedAvatar(-1);
		};
		reader.readAsDataURL(file);
	};

	// Form submission handler
	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);

		try {
			// Store phone number in the input values for later use
			setInputValues((prev) => ({ ...prev, phoneNumber }));

      const user = await getUserByPhoneNumber(`+91${phoneNumber}`);

      if (user) {
        toast.error("User already exists");
        return;
      }

			const response = await sendOTP(`+91${phoneNumber}`);

			if (response?.orderId) {
				toast.success("OTP sent successfully!");
				setOrderId(response.orderId);
				setShowVerification(true);
			} else {
				throw new Error("Failed to send OTP");
			}
		} catch (error) {
			toast.error(error.message || "Failed to send OTP. Try again later.");
		} finally {
			setIsLoading(false);
		}
	};

	// OTP verification handler
	const handleVerify = async (otpValue) => {
		try {
			const res = await verifyOTP({
				otp: otpValue,
				orderId,
				phoneNumber: `+91${phoneNumber}`,
			});

			if (res.isOTPVerified) {
				// Prepare data for registration
				const registrationData = {
					...inputValues,
					phoneNumber: `+91${phoneNumber}`,
					...formDetails,
					isInvestor: userType === "investor",
					userType: userType === "investor" ? "investor" : "startup employee",
				};

				// Add appropriate avatar data
				if (selectedAvatar === -1 && customAvatar) {
					// Custom avatar case - send base64 data
					registrationData.profilePicture = customAvatar;
				} else {
					// Predefined avatar case - send index
					registrationData.avatarIndex = selectedAvatar;
				}

				const response = await googleRegisterApi(registrationData);

				if (response.status === 200) {
					const { user, token } = response;
					// Save login state and token
					localStorage.setItem("accessToken", token);
					localStorage.setItem("isLoggedIn", "true");

					// Handle user visit count
					const userVisitCount = localStorage.getItem("userVisit")
						? parseInt(localStorage.getItem("userVisit")) + 1
						: 1;
					localStorage.setItem("userVisit", userVisitCount);

					// Save account to appropriate storage based on user type
					const storedAccountsKey =
						user.isInvestor === "true" ? "InvestorAccounts" : "StartupAccounts";
					const storedAccounts =
						JSON.parse(localStorage.getItem(storedAccountsKey)) || [];

					if (
						!storedAccounts.some((account) => account.user?._id === user?._id)
					) {
						storedAccounts.push(response);
						localStorage.setItem(
							storedAccountsKey,
							JSON.stringify(storedAccounts)
						);
					}

					// Update Redux state
					dispatch(loginSuccess(user));

					// Show success message and redirect
					toast.success("Account created successfully!");
					router.push(user.isInvestor === "true" ? "/investor/home" : "/home");
				} else {
					throw new Error("Something went wrong. Please try again.");
				}
			} else {
				throw new Error("Invalid OTP");
			}
		} catch (error) {
			toast.error(error.message || "Error validating OTP");
			throw error;
		}

		setShowVerification(false);
	};

	// OTP resend handler
	const handleResendOTP = async () => {
		try {
			const response = await sendOTP("+91" + phoneNumber);
			if (response?.orderId) {
				setOrderId(response.orderId);
				toast.success("OTP resent successfully!");
			} else {
				throw new Error("Failed to resend OTP");
			}
		} catch (error) {
			toast.error(error.message || "Failed to resend OTP. Try again later.");
		}
	};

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

	return (
		<div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50 to-pink-100 dark:from-slate-950 dark:to-slate-900">
			<header className="max-w-6xl p-4 pl-14 flex justify-between items-center">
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
						className="bg-pink-50 dark:bg-slate-800 p-8 flex flex-col items-center justify-center text-center"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
					>
						<motion.div variants={itemVariants} className="mb-8">
							<div className="relative w-64 h-64">
								<div className="absolute inset-0 rounded-full border-2 border-dashed border-orange-400 animate-spin-slow"></div>
								<div
									className="absolute inset-2 bg-blue-400 rounded-full overflow-hidden cursor-pointer"
									onClick={() => fileInputRef.current?.click()}
								>
									{selectedAvatar === -1 && customAvatar ? (
										<Image
											src={customAvatar}
											alt="Custom profile"
											width={200}
											height={200}
											className="w-full h-full object-cover"
										/>
									) : (
										<Image
											src={
												avatars[selectedAvatar] ||
												"/placeholder.svg?height=200&width=200"
											}
											alt="Profile avatar"
											width={200}
											height={200}
											className="w-full h-full object-cover"
										/>
									)}
									<div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
										<Upload className="text-white h-10 w-10" />
									</div>
								</div>
								{/* Hidden file input */}
								<input
									type="file"
									ref={fileInputRef}
									onChange={handleAvatarUpload}
									accept="image/*"
									className="hidden"
								/>
							</div>
						</motion.div>

						<motion.div variants={itemVariants} className="mb-6">
							<p className="text-slate-600 dark:text-slate-300 mb-4">
								Choose your avatar or upload a custom one
							</p>
							<div className="flex gap-3 justify-center flex-wrap">
								{/* Custom upload button */}
								<motion.button
									whileHover={{ scale: 1.1 }}
									whileTap={{ scale: 0.95 }}
									onClick={() => fileInputRef.current?.click()}
									className={cn(
										"w-12 h-12 rounded-full overflow-hidden border-2 bg-slate-200 dark:bg-slate-700 flex items-center justify-center",
										selectedAvatar === -1 && customAvatar
											? "border-orange-500 dark:border-orange-400"
											: "border-transparent"
									)}
								>
									<Upload className="h-6 w-6 text-slate-600 dark:text-slate-400" />
								</motion.button>

								{/* Predefined avatars */}
								{avatars.map((avatar, index) => (
									<motion.button
										key={index}
										whileHover={{ scale: 1.1 }}
										whileTap={{ scale: 0.95 }}
										onClick={() => setSelectedAvatar(index)}
										className={cn(
											"w-12 h-12 rounded-full overflow-hidden border-2",
											selectedAvatar === index
												? "border-orange-500 dark:border-orange-400"
												: "border-transparent"
										)}
									>
										<Image
											src={avatar || "/placeholder.svg?height=50&width=50"}
											alt={`Avatar ${index + 1}`}
											width={50}
											height={50}
											className="w-full h-full object-cover"
										/>
									</motion.button>
								))}
							</div>
						</motion.div>

						<motion.div variants={itemVariants}>
							<h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
								Join India's biggest community of startups and investors
							</h2>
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
							Create your account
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
										Startup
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
							<p className="text-slate-600 dark:text-slate-400 mb-4 text-center">
								Create account using social networks
							</p>

							<motion.button
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 mx-auto"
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

							<div className="flex items-center my-6">
								<div className="flex-1 border-t border-slate-200 dark:border-slate-700"></div>
								<span className="px-4 text-sm text-slate-500 dark:text-slate-400">
									Or
								</span>
								<div className="flex-1 border-t border-slate-200 dark:border-slate-700"></div>
							</div>
						</motion.div>

						<motion.form variants={itemVariants} onSubmit={handleSubmit}>
							<div className="mb-6">
								<div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-md h-12 px-3 mb-6">
									<div className="flex items-center mr-2">
										<span className="ml-2 text-slate-600 dark:text-slate-400">
											+91
										</span>
									</div>
									<Input
										type="tel"
										placeholder="Mobile Number"
										value={phoneNumber}
										onChange={(e) => setPhoneNumber(e.target.value)}
										className="bg-transparent border-none h-full focus-visible:ring-0 focus-visible:ring-offset-0"
										required
									/>
								</div>
							</div>

							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className="w-full flex justify-center items-center"
							>
								<Button
									type="submit"
									disabled={isLoading || !phoneNumber}
									className={cn(
										"w-fit h-10 text-white rounded-full",
										userType === "startup"
											? "bg-orange-500 hover:bg-orange-600"
											: "bg-lime-500 hover:bg-lime-600"
									)}
								>
									{isLoading ? "Sending..." : "Create Account"}
								</Button>
							</motion.div>
						</motion.form>

						<motion.div variants={itemVariants} className="mt-6 text-center">
							<p className="text-slate-600 dark:text-slate-400">
								Already have an account?{" "}
								<Link
									href="/login"
									className={cn(
										"font-medium hover:underline",
										userType === "startup"
											? "text-orange-500 hover:text-orange-600 dark:text-orange-400"
											: "text-lime-500 hover:text-lime-600 dark:text-lime-400"
									)}
								>
									Login here
								</Link>
							</p>
						</motion.div>
					</motion.div>
				</motion.div>
			</main>

			{/* OTP Verification Popup */}
			<OTPVerificationPopup
				isOpen={showVerification}
				onClose={() => setShowVerification(false)}
				onVerify={handleVerify}
				phoneNumber={phoneNumber}
				onResendOTP={handleResendOTP}
				onChangePhone={() => setShowVerification(false)}
				otpLength={6}
				verificationImage={otpBanner}
			/>
		</div>
	);
}
