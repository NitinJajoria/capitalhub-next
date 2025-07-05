"use client";

import { motion } from "framer-motion";
import LoginForm from "@/components/Login/components/LoginForm.jsx";

const RightPanel = ({ onOTPSent }) => {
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
			<LoginForm onOTPSent={onOTPSent} />
		</motion.div>
	);
};

export default RightPanel;
