"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import OTPVerificationPopup from "@/components/Popup/OTPVerificationPopup";
import otpBanner from "@/public/Images/login/LoginRocket.png";

const OTPHandler = ({ isOpen, onClose, orderId, phoneNumber, userType }) => {
	const [currentOrderId, setCurrentOrderId] = useState(orderId);

	// Handle OTP verification
	const handleVerify = async (otp) => {
		// We will remove it later
		if (otp === "123456") {
			toast.success("OTP verified successfully (mock)!");
			onClose();
			return;
		}
	};

	// Resend OTP
	const handleResendOTP = async () => {
		// We will remove it later
		toast.success("OTP resent successfully (mock)!");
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
