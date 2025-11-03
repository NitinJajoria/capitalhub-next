"use client";

import { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Upload } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Form,
	FormField,
	FormItem,
	FormLabel,
	FormControl,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectTrigger,
	SelectContent,
	SelectItem,
	SelectValue,
} from "@/components/ui/select";
import {
	Card,
	CardHeader,
	CardTitle,
	CardContent,
	CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { signOut, useSession } from "next-auth/react";

// Components
import OTPVerificationPopup from "@/components/Popup/OTPVerificationPopup";

// Images
import Avatar1 from "@/public/Images/avatars/image-1.png";
import Avatar2 from "@/public/Images/avatars/image-2.png";
import Avatar3 from "@/public/Images/avatars/image-3.png";
import Avatar4 from "@/public/Images/avatars/image-4.png";
import Avatar5 from "@/public/Images/avatars/image.png";
import otpBanner from "@/public/Images/otpBanner.png";

// Avatar images
const avatars = [Avatar1, Avatar2, Avatar3, Avatar4, Avatar5];

const convertImageToBase64 = async (imageSrc) => {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => {
			const canvas = document.createElement("canvas");
			canvas.width = img.width;
			canvas.height = img.height;
			const ctx = canvas.getContext("2d");
			ctx.drawImage(img, 0, 0);
			try {
				const base64 = canvas.toDataURL("image/png");
				resolve(base64);
			} catch (error) {
				reject(error);
			}
		};
		img.onerror = reject;
		img.src = imageSrc;
	});
};

export default function SignupPage() {
	const [selectedAvatar, setSelectedAvatar] = useState(0);
	const [customAvatar, setCustomAvatar] = useState(null);
	const [userType, setUserType] = useState("startup");
	const [showVerification, setShowVerification] = useState(false);
	const [phoneNumber, setPhoneNumber] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [orderId, setOrderId] = useState(null); // Store OTP orderId
	const [activeTab, setActiveTab] = useState("email"); // "email" or "google"
	// Inline onboarding states
	const [inOnboarding, setInOnboarding] = useState(false);
	const [onboardingStep, setOnboardingStep] = useState(0); // 0 basic, 1 company
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [avatarDataUrl, setAvatarDataUrl] = useState(null);
	const [prefilledEmail, setPrefilledEmail] = useState("");
	const [prefilledName, setPrefilledName] = useState({
		firstName: "",
		lastName: "",
	});

	const fileInputRef = useRef(null);
	const router = useRouter();
	const { data: session, status } = useSession();

	// Reset all signup state and forms
	const resetSignupState = () => {
		setInOnboarding(false);
		setOnboardingStep(0);
		setIsSubmitting(false);
		setAvatarDataUrl(null);
		setPrefilledEmail("");
		setPrefilledName({ firstName: "", lastName: "" });
		setSelectedAvatar(0);
		setCustomAvatar(null);
		setShowVerification(false);
		setPhoneNumber("");
		setIsLoading(false);
		setOrderId(null);
		setActiveTab("email");
		
		// Reset forms
		formBasic.reset({
			firstName: "",
			lastName: "",
			email: "",
			phone: "",
			linkedin: "",
		});
		formCompany.reset({
			companyLogo: "",
			companyName: "",
			companySize: "",
			industry: "",
			stage: "",
			website: "",
			country: "",
		});
		
		// Clear localStorage
		try {
			localStorage.removeItem("onboarding_role");
			localStorage.removeItem("onboarding_avatar");
		} catch {}
		
		// Clear any existing NextAuth session if present
		if (session) {
			signOut({ redirect: false });
		}
	};

	// Reset state when component mounts to ensure clean state
	useEffect(() => {
		resetSignupState();
	}, []);

	// Handle back button from onboarding
	const handleBackToSignup = () => {
		resetSignupState();
	};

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
			setSelectedAvatar(-1);
		};
		reader.readAsDataURL(file);
	};

	// Form submission handler
	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);

		try {
			// 1. Check if username is available (optional, if you want to use username)
			// const usernameCheck = await checkUsernameAvailability({ userName: phoneNumber }).unwrap();
			// if (!usernameCheck.available) {
			// 	toast.error("Username not available");
			// 	setIsLoading(false);
			// 	return;
			// }

			// 2. Send OTP and check if user exists
			const otpRes = await userSignupByOtp(`+91${phoneNumber}`).unwrap();
			if (!otpRes.status) {
				toast.error(otpRes.message || "User already exists");
				setIsLoading(false);
				return;
			}
			// Store orderId for OTP verification
			setOrderId(otpRes.orderId);
			// 3. Show OTP verification popup
			setShowVerification(true);
			setIsLoading(false);
		} catch (err) {
			toast.error(err?.data?.message || "Failed to start signup");
			setIsLoading(false);
		}
	};

	// Import the SignupTabs component
	const SignupTabs = dynamic(() => import("@/components/Signup/SignupTabs"), {
		loading: () => <p>Loading...</p>,
	});

	// Utility
	const isValidUrl = (url) => {
		try {
			new URL(url);
			return true;
		} catch {
			return false;
		}
	};

	// Schemas
	const basicSchema = z.object({
		firstName: z.string().min(1, "Required"),
		lastName: z.string().min(1, "Required"),
		email: z.string().email("Enter a valid email"),
		phone: z.string().optional(),
		linkedin: z
			.string()
			.optional()
			.refine((val) => !val || isValidUrl(val), {
				message: "Enter a valid URL",
			}),
	});

	const companySchema = z.object({
		companyLogo: z.string().optional(),
		companyName: z.string().min(2, "Required"),
		companySize: z.string().min(1, "Required"),
		industry: z.string().min(2, "Required"),
		stage: z.enum(["idea", "pre-revenue", "growth"], {
			errorMap: () => ({ message: "Select a stage" }),
		}),
		website: z
			.string()
			.optional()
			.refine((val) => !val || isValidUrl(val), {
				message: "Enter a valid URL",
			}),
		country: z.string().min(2, "Required"),
	});

	const formBasic = useForm({
		resolver: zodResolver(basicSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			phone: "",
			linkedin: "",
		},
		mode: "onChange",
	});

	const formCompany = useForm({
		resolver: zodResolver(companySchema),
		defaultValues: {
			companyLogo: "",
			companyName: "",
			companySize: "",
			industry: "",
			stage: "",
			website: "",
			country: "",
		},
		mode: "onChange",
	});

	// Start onboarding after OTP or Google
	// const handleStartOnboarding = (prefill = {}) => {
	// 	// Determine avatar
	// 	let avatar = null;
	// 	if (customAvatar) {
	// 		avatar = customAvatar;
	// 	} else if (selectedAvatar >= 0 && avatars[selectedAvatar]?.src) {
	// 		avatar = avatars[selectedAvatar]?.src;
	// 	}
	// 	setAvatarDataUrl(avatar || null);

	// 	// Prefill values
	// 	const { email = "", firstName = "", lastName = "" } = prefill;
	// 	setPrefilledEmail(email);
	// 	setPrefilledName({ firstName, lastName });
	// 	formBasic.reset({
	// 		firstName,
	// 		lastName,
	// 		email,
	// 		phone: "",
	// 		linkedin: "",
	// 	});

	// 	// Show onboarding wizard inline
	// 	setInOnboarding(true);
	// 	setOnboardingStep(0);
	// };

	const handleStartOnboarding = async (prefill = {}) => {
		// Determine avatar and convert to base64
		let avatar = null;

		if (customAvatar) {
			// Custom avatar is already in base64 format from FileReader
			avatar = customAvatar;
		} else if (selectedAvatar >= 0 && avatars[selectedAvatar]) {
			// Convert predefined avatar to base64
			try {
				const imageSrc = avatars[selectedAvatar].src || avatars[selectedAvatar];
				avatar = await convertImageToBase64(imageSrc);
			} catch (error) {
				console.error("Error converting avatar to base64:", error);
				toast.error("Failed to process avatar image");
			}
		}

		setAvatarDataUrl(avatar || null);

		// Prefill values
		const { email = "", firstName = "", lastName = "" } = prefill;
		setPrefilledEmail(email);
		setPrefilledName({ firstName, lastName });
		formBasic.reset({
			firstName,
			lastName,
			email,
			phone: "",
			linkedin: "",
		});

		// Show onboarding wizard inline
		setInOnboarding(true);
		setOnboardingStep(0);
	};

	const handleLogoChange = async (file) => {
		if (!file) return;
		const reader = new FileReader();
		reader.onloadend = () => {
			const base64 = reader.result;
			formCompany.setValue("companyLogo", String(base64), {
				shouldValidate: true,
			});
		};
		reader.readAsDataURL(file);
	};

	const nextStep = async () => {
		const valid = await formBasic.trigger();
		if (!valid) {
			toast.error("Please complete required basic details");
			return;
		}
		setOnboardingStep(1);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const prevStep = () => {
		setOnboardingStep(0);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const finishOnboarding = async () => {
		const valid = await formCompany.trigger();
		if (!valid) {
			toast.error("Please complete required company details");
			return;
		}
		setIsSubmitting(true);
		try {
			const payload = {
				// Basic
				...formBasic.getValues(),
				// Company
				...formCompany.getValues(),
				// Role & avatar
				role: userType,
				profilePicture: avatarDataUrl || null,
			};

			const res = await fetch("/api/auth/register-onboard", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data?.message || "Registration failed");

			toast.success("Account created! Check your email for onboarding.");
			
			// Clean up state and session before redirecting
			resetSignupState();
			
			// Return user to login
			router.push("/login");
		} catch (err) {
			toast.error(err.message || "Failed to complete onboarding");
		} finally {
			setIsSubmitting(false);
		}
	};

	// OTP verification handler
	// const handleVerify = async (otpValue) => {
	// 	try {
	// 		// Determine which avatar to send
	// 		let profilePicture = null;
	// 		if (customAvatar) {
	// 			profilePicture = customAvatar;
	// 		} else if (selectedAvatar >= 0 && avatars[selectedAvatar]) {
	// 			profilePicture = avatars[selectedAvatar];
	// 		}

	// 		const base64Data = profilePicture.blurDataUrl;

	// 		// 4. Verify OTP for signup
	// 		const verifyRes = await verifyOtpForSignup({
	// 			orderId: orderId, // Use stored orderId
	// 			otp: otpValue,
	// 			phoneNumber: `+91${phoneNumber}`,
	// 			isInvestor: userType === "investor",
	// 			base64Data, // Pass the selected avatar
	// 		}).unwrap();
	// 		if (!verifyRes.status) {
	// 			toast.error(verifyRes.message || "OTP verification failed");
	// 			return;
	// 		}
	// 		// 5. Save required data (name, email, etc.)
	// 		// const saveRes = await saveRequiredData({
	// 		// 	firstName: "", // Collect from form if needed
	// 		// 	lastName: "",
	// 		// 	email: "",
	// 		// 	userName: phoneNumber, // Or another username
	// 		// 	investorData: userType === "investor" ? {} : undefined,
	// 		// }).unwrap();
	// 		// if (!saveRes.status) {
	// 		// 	toast.error(saveRes.message || "Failed to save user data");
	// 		// 	return;
	// 		// }
	// 		toast.success("Account created successfully!");
	// 		setShowVerification(false);
	// 		router.push(userType === "investor" ? "/investor/home" : "/startup/home");
	// 	} catch (err) {
	// 		toast.error(err?.data?.message || "Failed to verify OTP");
	// 	}
	// };

	const handleVerify = async (otpValue) => {
		try {
			// Determine which avatar to send
			let profilePicture = null;

			if (customAvatar) {
				// Custom avatar is already base64
				profilePicture = customAvatar;
			} else if (selectedAvatar >= 0 && avatars[selectedAvatar]) {
				// Convert predefined avatar to base64
				try {
					const imageSrc =
						avatars[selectedAvatar].src || avatars[selectedAvatar];
					profilePicture = await convertImageToBase64(imageSrc);
				} catch (error) {
					console.error("Error converting avatar to base64:", error);
				}
			}

			// 4. Verify OTP for signup
			const verifyRes = await verifyOtpForSignup({
				orderId: orderId,
				otp: otpValue,
				phoneNumber: `+91${phoneNumber}`,
				isInvestor: userType === "investor",
				base64Data: profilePicture, // Send base64 string
			}).unwrap();

			if (!verifyRes.status) {
				toast.error(verifyRes.message || "OTP verification failed");
				return;
			}

			toast.success("Account created successfully!");
			setShowVerification(false);
			router.push(userType === "investor" ? "/investor/home" : "/startup/home");
		} catch (err) {
			toast.error(err?.data?.message || "Failed to verify OTP");
		}
	};

	// OTP resend handler
	const handleResendOTP = async () => {
		try {
			await resendOtp(phoneNumber).unwrap();
			toast.success("OTP resent successfully!");
		} catch (err) {
			toast.error(err?.data?.message || "Failed to resend OTP");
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
		<div className="min-h-screen flex flex-col bg-linear-to-br from-pink-50 to-pink-100 dark:from-slate-950 dark:to-slate-900">
			{inOnboarding ? (
				// Inline Onboarding Wizard
				<main className="flex-1">
					<header className="max-w-6xl mx-auto p-4 flex justify-between items-center">
						<button 
							onClick={handleBackToSignup}
							className="flex items-center text-primary hover:text-primary/80 transition-colors"
						>
							<ArrowLeft className="mr-2 h-5 w-5" />
							<span>Back to Signup</span>
						</button>
						<div className="text-sm text-slate-600 dark:text-slate-400">
							Step {onboardingStep + 1} of 2
						</div>
					</header>

					<section className="max-w-4xl mx-auto p-4">
						<Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-xl">
							<CardHeader>
								<CardTitle className="text-2xl">
									{onboardingStep === 0 ? "Basic Details" : "Company Details"}
								</CardTitle>
							</CardHeader>
							<CardContent>
								{onboardingStep === 0 ? (
									<Form {...formBasic}>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
											<FormField
												control={formBasic.control}
												name="firstName"
												render={({ field }) => (
													<FormItem>
														<FormLabel>First name</FormLabel>
														<FormControl>
															<Input placeholder="John" {...field} />
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
											<FormField
												control={formBasic.control}
												name="lastName"
												render={({ field }) => (
													<FormItem>
														<FormLabel>Last name</FormLabel>
														<FormControl>
															<Input placeholder="Doe" {...field} />
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
											<FormField
												control={formBasic.control}
												name="email"
												render={({ field }) => (
													<FormItem className="md:col-span-2">
														<FormLabel>Email</FormLabel>
														<FormControl>
															<Input
																type="email"
																placeholder="name@example.com"
																{...field}
															/>
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
											<FormField
												control={formBasic.control}
												name="phone"
												render={({ field }) => (
													<FormItem>
														<FormLabel>Phone (optional)</FormLabel>
														<FormControl>
															<Input placeholder="+91 98765 43210" {...field} />
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
											<FormField
												control={formBasic.control}
												name="linkedin"
												render={({ field }) => (
													<FormItem>
														<FormLabel>
															LinkedIn profile URL (optional)
														</FormLabel>
														<FormControl>
															<Input
																placeholder="https://www.linkedin.com/in/username"
																{...field}
															/>
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
										</div>
									</Form>
								) : (
									<Form {...formCompany}>
										<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
											<div className="md:col-span-2">
												<FormLabel>Company logo (optional)</FormLabel>
												<div className="flex items-center gap-4 mt-2">
													<div className="size-16 flex-shrink-0 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
														{formCompany.watch("companyLogo") ? (
															<img
																src={formCompany.watch("companyLogo")}
																alt="Logo"
																className="object-cover w-16 h-16"
															/>
														) : (
															<div className="w-16 h-16 flex items-center justify-center text-slate-500 text-xs">
																N/A
															</div>
														)}
													</div>
													<Input
														type="file"
														accept="image/*"
														onChange={(e) =>
															handleLogoChange(e.target.files?.[0])
														}
														className="cursor-pointer"
													/>
												</div>
											</div>

											<div>
												<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
													Company name
												</label>
												<Input
													placeholder="Acme Inc."
													value={formCompany.watch("companyName")}
													onChange={(e) =>
														formCompany.setValue(
															"companyName",
															e.target.value,
															{
																shouldValidate: true,
															}
														)
													}
													className="mt-2"
												/>
												{formCompany.formState.errors.companyName && (
													<p className="text-sm text-red-500 mt-1">
														{formCompany.formState.errors.companyName.message}
													</p>
												)}
											</div>

											<div>
												<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
													Company size
												</label>
												<Select
													value={formCompany.watch("companySize")}
													onValueChange={(value) =>
														formCompany.setValue("companySize", value, {
															shouldValidate: true,
														})
													}
												>
													<SelectTrigger className="w-full bg-white dark:bg-slate-900 mt-2">
														<SelectValue placeholder="Select size" />
													</SelectTrigger>
													<SelectContent className="bg-white dark:bg-slate-900">
														<SelectItem value="1-10">1-10</SelectItem>
														<SelectItem value="11-50">11-50</SelectItem>
														<SelectItem value="51-200">51-200</SelectItem>
														<SelectItem value="200+">200+</SelectItem>
													</SelectContent>
												</Select>
												{formCompany.formState.errors.companySize && (
													<p className="text-sm text-red-500 mt-1">
														{formCompany.formState.errors.companySize.message}
													</p>
												)}
											</div>

											<div>
												<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
													Industry
												</label>
												<Input
													placeholder="Fintech, Healthtech, etc."
													value={formCompany.watch("industry")}
													onChange={(e) =>
														formCompany.setValue("industry", e.target.value, {
															shouldValidate: true,
														})
													}
													className="mt-2"
												/>
												{formCompany.formState.errors.industry && (
													<p className="text-sm text-red-500 mt-1">
														{formCompany.formState.errors.industry.message}
													</p>
												)}
											</div>

											<div>
												<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
													Stage
												</label>
												<Select
													value={formCompany.watch("stage")}
													onValueChange={(value) =>
														formCompany.setValue("stage", value, {
															shouldValidate: true,
														})
													}
												>
													<SelectTrigger className="w-full bg-white dark:bg-slate-900 mt-2">
														<SelectValue placeholder="Select stage" />
													</SelectTrigger>
													<SelectContent className="bg-white dark:bg-slate-900">
														<SelectItem value="idea">Idea</SelectItem>
														<SelectItem value="pre-revenue">
															Pre Revenue
														</SelectItem>
														<SelectItem value="growth">Growth</SelectItem>
													</SelectContent>
												</Select>
												{formCompany.formState.errors.stage && (
													<p className="text-sm text-red-500 mt-1">
														{formCompany.formState.errors.stage.message}
													</p>
												)}
											</div>

											<FormField
												control={formCompany.control}
												name="website"
												render={({ field }) => (
													<FormItem>
														<FormLabel>Website URL (optional)</FormLabel>
														<FormControl>
															<Input
																placeholder="https://company.com"
																{...field}
															/>
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>

											<FormField
												control={formCompany.control}
												name="country"
												render={({ field }) => (
													<FormItem>
														<FormLabel>Location</FormLabel>
														<FormControl>
															<Input placeholder="Bangalore" {...field} />
														</FormControl>
														<FormMessage />
													</FormItem>
												)}
											/>
										</div>
									</Form>
								)}
							</CardContent>
							<CardFooter className="flex justify-between">
								{onboardingStep === 0 ? (
									<>
										<div />
										<Button
											onClick={nextStep}
											className="rounded-full px-6 py-2"
										>
											Next
										</Button>
									</>
								) : (
									<>
										<Button
											variant="outline"
											onClick={prevStep}
											className="rounded-full px-6 py-2"
										>
											Back
										</Button>
										<Button
											onClick={finishOnboarding}
											disabled={isSubmitting}
											className="rounded-full px-6 py-2"
										>
											{isSubmitting ? "Submitting..." : "Complete"}
										</Button>
									</>
								)}
							</CardFooter>
						</Card>
					</section>
				</main>
			) : (
				// Original signup content (hidden once onboarding starts)
				<main className="flex-1 flex items-center justify-center p-4 md:p-8 md:pt-0">
					<motion.div
						className="w-full max-w-6xl grid md:grid-cols-2 gap-8 rounded-xl overflow-hidden shadow-lg"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.5 }}
					>
						{/* Left Panel */}
						<motion.div
							className="bg-pink-50 dark:bg-slate-800 p-8 flex flex-col items-center justify-center text-center relative"
							variants={containerVariants}
							initial="hidden"
							animate="visible"
						>
							<header className="absolute top-5 left-5 max-w-6xl p-4 flex justify-between items-center">
								<Link href="/" className="flex items-center text-primary">
									<ArrowLeft className="mr-2 h-5 w-5" />
									<span>Back</span>
								</Link>
							</header>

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

							<div>
								<h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
									Join India&apos;s biggest community of startups and investors
								</h2>
							</div>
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

							{/* User Type Tabs */}
							<motion.div variants={itemVariants}>
								<Tabs
									defaultValue="startup"
									value={userType}
									onValueChange={setUserType}
									className="w-full"
								>
									<TabsList className="grid w-full grid-cols-2 gap-4 rounded-full">
										<TabsTrigger
											value="startup"
											className="data-[state=active]:bg-orange-500 data-[state=active]:text-white dark:data-[state=active]:bg-orange-500 rounded-full cursor-pointer"
										>
											Startup
										</TabsTrigger>
										<TabsTrigger
											value="investor"
											className="data-[state=active]:bg-lime-400 data-[state=active]:text-slate-800 dark:data-[state=active]:bg-lime-400 rounded-full cursor-pointer"
										>
											Investor
										</TabsTrigger>
									</TabsList>
								</Tabs>
							</motion.div>

							<div className="flex items-center justify-center my-6">
								<span className="px-4 text-sm text-slate-500 dark:text-white">
									Signup with
								</span>
							</div>

							{/* Signup Tabs Component */}
							<motion.div variants={itemVariants} className="mb-6">
								<SignupTabs
									userType={userType}
									avatarDataUrl={
										customAvatar
											? customAvatar
											: (selectedAvatar >= 0 && avatars[selectedAvatar]?.src) ||
											  null
									}
									onStartOnboarding={handleStartOnboarding}
								/>
							</motion.div>

							<motion.div variants={itemVariants} className="text-center">
								<p className="text-slate-600 dark:text-white">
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
			)}

			{/* Retained legacy phone OTP popup (not used in email flow) */}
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
