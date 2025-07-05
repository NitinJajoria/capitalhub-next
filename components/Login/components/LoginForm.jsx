"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";
import { useLogin } from "@/hooks/useLogin.jsx";
import AuthTabs from "@/components/Login/components/AuthTabs.jsx";
import SocialLogin from "@/components/Login/components/SocialLogin.jsx";
import LoginMethodSelector from "@/components/Login/components/LoginMethodSelector.jsx";
import LoginFormFields from "@/components/Login/components/LoginFormFields.jsx";

const LoginForm = ({ onOTPSent }) => {
	const { sendOtp, login, processLoginSuccess, loading } = useLogin();

	// State for form controls
	const [userType, setUserType] = useState("startup");
	const [loginMethod, setLoginMethod] = useState("email");
	const [inputValues, setInputValues] = useState({
		usernameOrEmail: "",
		password: "",
		phoneNumber: "",
	});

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
					onOTPSent(response.orderId, inputValues.phoneNumber, userType);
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

				processLoginSuccess(response, userType);
			}
		} catch (error) {
			console.error("Login error:", error);
			const errorMessage =
				error?.data?.message || "An error occurred. Please try again.";
			toast.error(errorMessage);
		}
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
		<>
			<motion.h1
				variants={itemVariants}
				className="text-center text-3xl font-bold text-slate-800 dark:text-white mb-6"
			>
				Login to your account
			</motion.h1>

			<motion.div variants={itemVariants}>
				<AuthTabs userType={userType} setUserType={setUserType} />
			</motion.div>

			<motion.div variants={itemVariants}>
				<SocialLogin />
				<LoginMethodSelector
					userType={userType}
					loginMethod={loginMethod}
					setLoginMethod={setLoginMethod}
				/>
			</motion.div>

			<motion.form variants={itemVariants} onSubmit={handleSubmit}>
				<LoginFormFields
					loginMethod={loginMethod}
					inputValues={inputValues}
					handleInputChange={handleInputChange}
				/>

				<motion.div
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					className="flex justify-center"
				>
					<Button
						type="submit"
						disabled={loading}
						className={cn(
							"w-[150px] py-2 px-8 h-10 rounded-full cursor-pointer",
							userType === "startup"
								? "text-white bg-orange-500 hover:bg-orange-600"
								: "bg-lime-500 hover:bg-lime-600 text-black"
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
		</>
	);
};

export default LoginForm;
