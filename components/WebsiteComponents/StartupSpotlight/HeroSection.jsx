"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CustomButton from "@/components/Shared/CustomButton";
import AnimatedHeroBackground from "@/components/Shared/AnimatedHeroBackground";

export default function HeroSection() {
	const [activeText, setActiveText] = useState(0);
	const textOptions = ["Get Discovered", "Get Reviewed", "Get Funded"];

	useEffect(() => {
		const interval = setInterval(() => {
			setActiveText((prev) => (prev + 1) % textOptions.length);
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<section className="relative min-h-screen relative flex flex-col items-center justify-center py-20 overflow-hidden">
			{/* Background with gradient overlay */}
			{/* <div className="absolute inset-0 bg-black z-0">
				<div className="absolute inset-0 bg-gradient-to-r from-green-900/40 via-black/80 to-orange-900/40"></div>
				<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,140,50,0.15),transparent_70%)]"></div>
			</div> */}
			<AnimatedHeroBackground />
			<div className="absolute inset-0 bg-black/40 -z-10" />
			<div className="w-full h-full bg-gradient absolute bottom-0 left-0 -z-10" />

			<div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-6"
				>
					<span className="text-sm font-medium">
						Welcome to Startup Spotlight
					</span>
				</motion.div>

				<h1 className="text-4xl md:text-6xl font-bold mb-4">
					<AnimatePresence mode="wait">
						<motion.span
							key={activeText}
							className="inline-block bg-linear-to-b from-orange-600 to-white bg-clip-text text-transparent leading-[108px]"
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							exit={{ y: -20, opacity: 0 }}
							transition={{ duration: 0.5 }}
						>
							{textOptions[activeText]}.
						</motion.span>
					</AnimatePresence>
				</h1>

				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
					className="text-3xl md:text-5xl font-bold mb-8 leading-tight"
				>
					India's Ultimate Arena for Startups
					<br />
					to Battle, Brag & Break Out!
				</motion.h2>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.6 }}
					className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto"
				>
					Step into the spotlight — where visionary founders go from underground
					to unforgettable.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.8 }}
				>
					<CustomButton
						label="Get Started"
						icon={<ArrowRight className="ml-2 h-4 w-4" />}
						background="bg-black/40"
					/>
				</motion.div>
			</div>
		</section>
	);
}
