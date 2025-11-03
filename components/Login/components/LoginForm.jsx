"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import AuthTabs from "@/components/Login/components/AuthTabs.jsx";
import SocialLogin from "@/components/Login/components/SocialLogin.jsx";
import LoginMethodSelector from "@/components/Login/components/LoginMethodSelector.jsx";
import LoginFormFields from "@/components/Login/components/LoginFormFields.jsx";

const LoginForm = ({
	onOTPSent,
	onSubmit,
	register,
	errors,
	authError,
	isLoggingIn,
	handleGoogleSignIn,
}) => {
	const router = useRouter();
	const [userType, setUserType] = useState("startup");
	const [loginMethod, setLoginMethod] = useState("email");
	const [inputValues, setInputValues] = useState({
		identifier: "",
		phone: "",
		password: "",
	});

	// Handle input changes
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setInputValues((prev) => ({ ...prev, [name]: value }));
	};

	// Handle form submission
	const handleSubmit = (e) => {
		e.preventDefault();

		if (loginMethod === "email") {
			// Email login logic using the provided onSubmit function
			onSubmit({
				identifier: inputValues.identifier,
				password: inputValues.password,
			});
		} else {
			// Phone login logic (OTP)
			console.log("Phone login with:", inputValues.phone);
			// Generate random order ID for OTP verification
			const orderId = "OTP" + Math.floor(Math.random() * 1000000);
			onOTPSent(orderId, inputValues.phone, userType);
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
						disabled={isLoggingIn}
						className={cn(
							"w-[150px] py-2 px-8 h-10 rounded-full cursor-pointer",
							userType === "startup"
								? "text-white bg-orange-500 hover:bg-orange-600"
								: "bg-lime-500 hover:bg-lime-600 text-black"
						)}
					>
						{isLoggingIn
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
