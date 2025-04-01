"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";

const OTPVerificationPopup = ({
	isOpen,
	onClose,
	onVerify,
	phoneNumber,
	onResendOTP,
	onChangePhone,
	otpLength = 6,
	verificationImage,
}) => {
	const [otp, setOtp] = useState(Array(otpLength).fill(""));
	const [isLoading, setIsLoading] = useState(false);
	const inputRefs = useRef([]);

	// Reset OTP when the modal is opened
	useEffect(() => {
		if (isOpen) {
			setOtp(Array(otpLength).fill(""));
			// Focus the first input when the modal opens
			setTimeout(() => {
				inputRefs.current[0]?.focus();
			}, 100);
		}
	}, [isOpen, otpLength]);

	const handleChange = (index, value) => {
		// Only allow numbers
		if (!/^[0-9]*$/.test(value)) return;

		const newOtp = [...otp];
		// Take only the last character if pasted content or multiple characters
		newOtp[index] = value.slice(-1);
		setOtp(newOtp);

		// Auto focus next input if value is entered
		if (value && index < otpLength - 1) {
			inputRefs.current[index + 1].focus();
		}
	};

	const handleKeyDown = (index, e) => {
		// Move to previous input on backspace
		if (e.key === "Backspace") {
			if (!otp[index] && index > 0) {
				inputRefs.current[index - 1].focus();
			}
		}

		// Handle pasting OTP
		if (e.key === "v" && (e.ctrlKey || e.metaKey)) {
			e.preventDefault();
			navigator.clipboard.readText().then((text) => {
				const pastedData = text.trim();
				// Check if pasted data is all digits and matches expected length
				if (/^\d+$/.test(pastedData) && pastedData.length === otpLength) {
					const newOtp = pastedData.split("").slice(0, otpLength);
					setOtp(newOtp);
					// Focus the last input
					inputRefs.current[otpLength - 1].focus();
				}
			});
		}
	};

	const handleSubmit = async () => {
		const otpValue = otp.join("");
		if (otpValue.length !== otpLength) {
			toast.error(`Please enter a ${otpLength}-digit OTP`);
			return;
		}

		setIsLoading(true);
		try {
			await onVerify(otpValue);
		} catch (error) {
			console.error("OTP verification failed:", error);
		} finally {
			setIsLoading(false);
		}
	};

	if (!isOpen) return null;

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
		>
			<motion.div
				initial={{ scale: 0.9, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ type: "spring", damping: 25 }}
				className="bg-white dark:bg-slate-900 rounded-xl p-6 max-w-2xl w-full relative"
			>
				<button
					onClick={onClose}
					className="absolute right-4 top-4 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
				>
					<X className="h-5 w-5" />
				</button>

				<div className="flex flex-col md:flex-row gap-6 items-center">
					<div className="flex-1">
						<h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">
							Enter verification code
						</h2>
						<p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
							We have just sent a verification code to{" "}
							{phoneNumber ? `+91 ${phoneNumber}` : "your mobile number"}
						</p>

						<div className="flex justify-center gap-2 mb-6">
							{otp.map((digit, index) => (
								<Input
									key={index}
									ref={(el) => (inputRefs.current[index] = el)}
									type="text"
									inputMode="numeric"
									maxLength={1}
									value={digit}
									onChange={(e) => handleChange(index, e.target.value)}
									onKeyDown={(e) => handleKeyDown(index, e)}
									className="w-12 h-12 text-center text-lg bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
									aria-label={`Digit ${index + 1}`}
								/>
							))}
						</div>

						<div className="space-y-2 mb-6">
							<button
								onClick={onResendOTP}
								className="text-green-500 hover:text-green-600 text-sm font-medium"
							>
								Send the code again
							</button>
							<button
								onClick={onChangePhone}
								className="block text-green-500 hover:text-green-600 text-sm font-medium"
							>
								Change phone number
							</button>
						</div>

						<Button
							onClick={handleSubmit}
							disabled={isLoading || otp.join("").length !== otpLength}
							className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full"
						>
							{isLoading ? "Verifying..." : "Verify"}
						</Button>
					</div>

					{verificationImage && (
						<div className="hidden md:block">
							<Image
								src={verificationImage}
								alt="Verification"
								width={150}
								height={150}
								className="w-72 h-auto"
							/>
						</div>
					)}
				</div>
			</motion.div>
		</motion.div>
	);
};

export default OTPVerificationPopup;
