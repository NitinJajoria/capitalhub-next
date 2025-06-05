import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
	CheckCircle,
	Loader2,
	Send,
	User,
	Phone,
	Mail,
	DollarSign,
} from "lucide-react";

const Invest = () => {
	const [formData, setFormData] = useState({
		fullName: "",
		mobile: "",
		email: "",
		commitmentAmount: "",
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);
	const [errors, setErrors] = useState({});

	const commitmentOptions = [
		{ value: "₹1L - ₹2.5L", label: "₹1L - ₹2.5L" },
		{ value: "₹2.5L - ₹5L", label: "₹2.5L - ₹5L" },
		{ value: "₹5L - ₹10L", label: "₹5L - ₹10L" },
		{ value: "₹10L - ₹25L", label: "₹10L - ₹25L" },
		{ value: "₹25L - ₹50L", label: "₹25L - ₹50L" },
		{ value: "NoPreference", label: "Prefer not to disclose now" },
	];

	const validateForm = () => {
		const newErrors = {};

		if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
		if (!formData.mobile.trim()) newErrors.mobile = "Mobile number is required";
		if (!formData.email.trim()) newErrors.email = "Email is required";
		if (!formData.commitmentAmount)
			newErrors.commitmentAmount = "Please select commitment amount";

		// Basic email validation
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (formData.email && !emailRegex.test(formData.email)) {
			newErrors.email = "Please enter a valid email";
		}

		// Basic mobile validation (10 digits)
		const mobileRegex = /^\d{10}$/;
		if (
			formData.mobile &&
			!mobileRegex.test(formData.mobile.replace(/\D/g, ""))
		) {
			newErrors.mobile = "Please enter a valid 10-digit mobile number";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
		// Clear error when user starts typing
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: "" }));
		}
	};

	const handleSubmit = async () => {
		if (!validateForm()) return;

		setIsSubmitting(true);

		// Simulate API call
		try {
			await new Promise((resolve) => setTimeout(resolve, 2000));
			setIsSubmitted(true);
		} catch (error) {
			console.error("Submission failed:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const containerVariants = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.6,
				staggerChildren: 0.1,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.4 },
		},
	};

	const buttonVariants = {
		hover: {
			scale: 1.02,
			transition: { duration: 0.2 },
		},
		tap: { scale: 0.98 },
	};

	if (isSubmitted) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900 flex items-center justify-center p-4">
				<motion.div
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.6, ease: "easeOut" }}
				>
					<Card className="w-full max-w-md bg-white/10 backdrop-blur-md border-white/20">
						<CardContent className="text-center p-8">
							<motion.div
								initial={{ scale: 0 }}
								animate={{ scale: 1 }}
								transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
							>
								<CheckCircle className="mx-auto h-16 w-16 text-green-400 mb-4" />
							</motion.div>
							<h2 className="text-2xl font-bold text-white mb-2">Thank You!</h2>
							<p className="text-gray-300">
								Your interest has been recorded successfully. We'll get back to
								you soon.
							</p>
						</CardContent>
					</Card>
				</motion.div>
			</div>
		);
	}

	return (
		<div className="h-[calc(100vh-65px)] flex items-center justify-center p-4">
			<motion.div
				variants={containerVariants}
				initial="hidden"
				animate="visible"
				className="w-full max-w-md"
			>
				<Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
					<CardHeader className="text-center pb-8">
						<motion.div variants={itemVariants}>
							<CardTitle className="text-3xl font-bold text-white mb-2">
								Contact Details
							</CardTitle>
							<CardDescription className="text-gray-300">
								Share your details to show your investment interest
							</CardDescription>
						</motion.div>
					</CardHeader>

					<CardContent className="space-y-6">
						<motion.div variants={itemVariants} className="space-y-2">
							<Label
								htmlFor="fullName"
								className="text-white flex items-center gap-2"
							>
								<User className="h-4 w-4" />
								Full Name
							</Label>
							<Input
								id="fullName"
								type="text"
								placeholder="Enter your full name"
								value={formData.fullName}
								onChange={(e) => handleInputChange("fullName", e.target.value)}
								className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-orange-400"
							/>
							{errors.fullName && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									className="text-red-400 text-sm"
								>
									{errors.fullName}
								</motion.p>
							)}
						</motion.div>

						<motion.div variants={itemVariants} className="space-y-2">
							<Label
								htmlFor="mobile"
								className="text-white flex items-center gap-2"
							>
								<Phone className="h-4 w-4" />
								Mobile Number
							</Label>
							<Input
								id="mobile"
								type="tel"
								placeholder="Enter your mobile number"
								value={formData.mobile}
								onChange={(e) => handleInputChange("mobile", e.target.value)}
								className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-orange-400"
							/>
							{errors.mobile && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									className="text-red-400 text-sm"
								>
									{errors.mobile}
								</motion.p>
							)}
						</motion.div>

						<motion.div variants={itemVariants} className="space-y-2">
							<Label
								htmlFor="email"
								className="text-white flex items-center gap-2"
							>
								<Mail className="h-4 w-4" />
								Email Address
							</Label>
							<Input
								id="email"
								type="email"
								placeholder="Enter your email address"
								value={formData.email}
								onChange={(e) => handleInputChange("email", e.target.value)}
								className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-orange-400"
							/>
							{errors.email && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									className="text-red-400 text-sm"
								>
									{errors.email}
								</motion.p>
							)}
						</motion.div>

						<motion.div variants={itemVariants} className="space-y-2">
							<Label className="text-white flex items-center gap-2">
								<DollarSign className="h-4 w-4" />
								Commitment Amount
							</Label>
							<Select
								value={formData.commitmentAmount}
								onValueChange={(value) =>
									handleInputChange("commitmentAmount", value)
								}
							>
								<SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-orange-400">
									<SelectValue placeholder="Select commitment amount" />
								</SelectTrigger>
								<SelectContent className="bg-[var(--background-secondary)] border-white/20">
									{commitmentOptions.map((option) => (
										<SelectItem
											key={option.value}
											value={option.value}
											className="text-white hover:bg-white/10"
										>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
							{errors.commitmentAmount && (
								<motion.p
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									className="text-red-400 text-sm"
								>
									{errors.commitmentAmount}
								</motion.p>
							)}
						</motion.div>

						<motion.div variants={itemVariants} className="pt-4">
							<motion.div
								variants={buttonVariants}
								whileHover="hover"
								whileTap="tap"
							>
								<Button
									onClick={handleSubmit}
									disabled={isSubmitting}
									className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 rounded-lg shadow-lg cursor-pointer"
								>
									{isSubmitting ? (
										<>
											<Loader2 className="mr-2 h-4 w-4 animate-spin" />
											Submitting...
										</>
									) : (
										<>
											<Send className="mr-2 h-4 w-4" />
											Show Interest
										</>
									)}
								</Button>
							</motion.div>
						</motion.div>

						<motion.div variants={itemVariants}>
							<Alert className="bg-[var(--background-secondary)] border-white/20">
								<AlertDescription className="text-blue-200 text-sm">
									Your information is secure and will only be used to contact
									you regarding investment opportunities.
								</AlertDescription>
							</Alert>
						</motion.div>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
};

export default Invest;
