"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import FloatingCircles from "@/components/Login/components/FloatingCircles.jsx";
import LoginRocket from "@/public/Images/login/LoginRocket.png";
import { ArrowLeft } from "lucide-react";

const LeftPanel = ({ userType }) => {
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
		<motion.div
			className="bg-pink-50 dark:bg-slate-800 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			<header className="absolute top-5 left-5 z-10 p-4 flex justify-between items-center">
				<Link href="/" className="flex items-center text-primary">
					<ArrowLeft className="mr-2 h-5 w-5" />
					<span>Back</span>
				</Link>
			</header>
			<FloatingCircles />

			<motion.div variants={itemVariants} className="relative z-10 mb-8">
				<Image
					src={LoginRocket || "/placeholder.svg"}
					alt="Login illustration"
					width={400}
					height={300}
					className="w-full max-w-md h-auto"
				/>
			</motion.div>

			<motion.div variants={itemVariants} className="relative z-10">
				<h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
					New Here?
				</h2>
				<p className="text-slate-600 dark:text-slate-300 mb-6">
					Create a account here
				</p>

				<Link href="/signup">
					<Button
						className={cn(
							"h-10 px-8 rounded-full cursor-pointer",
							userType === "startup"
								? "bg-orange-500 hover:bg-orange-600 text-white"
								: "bg-lime-500 hover:bg-lime-600 text-black"
						)}
					>
						Create account
					</Button>
				</Link>
			</motion.div>
		</motion.div>
	);
};

export default LeftPanel;
