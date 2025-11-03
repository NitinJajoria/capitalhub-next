"use client";

import { motion } from "framer-motion";
import LoginForm from "@/components/Login/components/LoginForm.jsx";

const RightPanel = ({ 
	onOTPSent, 
	onSubmit, 
	register, 
	errors, 
	authError, 
	isLoggingIn, 
	handleGoogleSignIn 
}) => {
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

	return (
		<motion.div
			className="bg-white dark:bg-slate-900 p-8 flex flex-col"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			<LoginForm 
				onOTPSent={onOTPSent}
				onSubmit={onSubmit}
				register={register}
				errors={errors}
				authError={authError}
				isLoggingIn={isLoggingIn}
				handleGoogleSignIn={handleGoogleSignIn}
			/>
		</motion.div>
	);
};

export default RightPanel;
