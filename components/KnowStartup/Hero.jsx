"use client";

import { motion } from "framer-motion";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";

export default function Hero() {
	return (
		<section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
			{/* Animated background */}
			<AnimatedHeroBackground />
			<div className="absolute inset-0 bg-black/40 -z-10" />
			<div className="w-full h-full bg-gradient absolute bottom-0 left-0 -z-10" />

			{/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)] HeroBg"></div> */}

			<motion.div
				className="relative z-10 max-w-6xl mx-auto text-center"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
			>
				<div className="flex items-center justify-center gap-4 mb-6">
					<div className="h-px w-12 bg-gray-500"></div>
					<h2 className="text-lg font-bold">
						# No 1 Company For <span className="text-orange-500">Startup</span>
					</h2>
					<div className="h-px w-12 bg-gray-500"></div>
				</div>
				<motion.h1
					className="text-4xl md:text-6xl font-bold mb-8 leading-tight"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3, duration: 0.8 }}
				>
					India&apos;s Leading Startup <br />
					Ecosystem
				</motion.h1>
				<motion.p
					className="text-lg md:text-xl mb-4 max-w-3xl mx-auto text-gray-300"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.5, duration: 0.8 }}
				>
					Unleash Your Startup&apos;s Full Potential Today – Unlock Growth,
					Build Connections, and Reach New Milestones!
				</motion.p>
				<motion.p
					className="text-base md:text-lg mb-4 max-w-2xl mx-auto text-gray-400"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.7, duration: 0.8 }}
				>
					Explore Exclusive database of 2000+ Angel Investors and 500+ VCs
				</motion.p>
				<motion.p
					className="text-base md:text-lg mb-8 max-w-2xl mx-auto text-gray-400"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.9, duration: 0.8 }}
				>
					Build Valuable Connections, Accelerate Your Funding, and Drive
					Unstoppable Growth for Your Startup.
				</motion.p>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 1.1, duration: 0.8 }}
				>
					<motion.button
						className="bg-black/60 hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						Claim Your Access Now
					</motion.button>
				</motion.div>
			</motion.div>
		</section>
	);
}
