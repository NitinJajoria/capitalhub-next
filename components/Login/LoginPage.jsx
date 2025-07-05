"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import LeftPanel from "@/components/Login/components/LeftPanel.jsx";
import RightPanel from "@/components/Login/components/RightPanel.jsx";
import OTPHandler from "@/components/Login/components/OTPHandler.jsx";

export default function LoginPage() {
	// OTP verification state
	const [showVerification, setShowVerification] = useState(false);
	const [orderId, setOrderId] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [userType, setUserType] = useState("startup");

	// Handle OTP sent callback
	const handleOTPSent = (newOrderId, newPhoneNumber, newUserType) => {
		setOrderId(newOrderId);
		setPhoneNumber(newPhoneNumber);
		setUserType(newUserType);
		setShowVerification(true);
	};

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
					<LeftPanel userType={userType} />
					<RightPanel onOTPSent={handleOTPSent} />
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
