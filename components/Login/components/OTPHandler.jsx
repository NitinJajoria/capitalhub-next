"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { useLogin } from "@/hooks/useLogin.jsx";
import OTPVerificationPopup from "@/components/Popup/OTPVerificationPopup";
import otpBanner from "@/public/Images/login/LoginRocket.png";

const OTPHandler = ({ isOpen, onClose, orderId, phoneNumber, userType }) => {
	const { verifyOtp, sendOtp, processLoginSuccess } = useLogin();
	const [currentOrderId, setCurrentOrderId] = useState(orderId);

	// Handle OTP verification
	const handleVerify = async (otp) => {
		try {
			const response = await verifyOtp({
				otp: otp,
				orderId: currentOrderId,
				phoneNumber: `+91${phoneNumber}`,
			}).unwrap();

			if (response?.isOTPVerified && response?.token && response?.user) {
				processLoginSuccess(response, userType);
				onClose();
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
			const response = await sendOtp("+91" + phoneNumber).unwrap();

			if (response?.orderId) {
				setCurrentOrderId(response.orderId);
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

	return (
		<OTPVerificationPopup
			isOpen={isOpen}
			onClose={onClose}
			onVerify={handleVerify}
			phoneNumber={phoneNumber}
			onResendOTP={handleResendOTP}
			onChangePhone={onClose}
			verificationImage={otpBanner}
		/>
	);
};

export default OTPHandler;
