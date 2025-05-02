"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedBackground from "@/components/Shared/AnimatedBg";

export function InvestNowSection() {
	const [isHovered, setIsHovered] = useState(false);
	const [hoveredCardIndex, setHoveredCardIndex] = useState(null);

	const cards = [
		{
			title: "Explore a Vast Startup Network",
			description: "Discover founders tackling real-world problems.",
		},
		{
			title: "Access Live Deals",
			description: "Invest early in game-changing startups.",
		},
		{
			title: "Seamless Portfolio Management",
			description: "Track investments & optimize your strategy.",
		},
		{
			title: "Private Investor Communities",
			description: "Collaborate with leading investors & share insights.",
		},
	];

	return (
		<section className="py-20 relative overflow-hidden">
			{/* Animated background */}
			<div className="absolute inset-0 bg-linear-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,100,0.1),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<motion.h2
					className="text-6xl md:text-8xl font-bold mb-16 text-center w-fit mx-auto"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
					onMouseEnter={() => setIsHovered(true)}
					onMouseLeave={() => setIsHovered(false)}
				>
					<span className="relative">
						<span className="text-gray-700">INVEST NOW</span>
						{isHovered && (
							<span className="absolute inset-0 bg-linear-to-r from-[#FD5901] via-[#80FBFF]  to-[#FFB951] bg-clip-text text-transparent">
								INVEST NOW
							</span>
						)}
					</span>
				</motion.h2>

				<div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
					{cards.map((card, index) => (
						<motion.div
							key={index}
							className={`p-6 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-green-900/50 transition-all duration-300 relative`}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
							whileHover={{
								y: -5,
								backgroundColor: "rgba(0, 50, 20, 0.3)",
							}}
							onMouseEnter={() => setHoveredCardIndex(index)}
							onMouseLeave={() => setHoveredCardIndex(null)}
						>
							{hoveredCardIndex === index && <AnimatedBackground />}
							{/* Change here */}
							<div className="absolute inset-0 bg-black/40 -z-10" />
							<h3 className="text-xl font-semibold mb-2">{card.title}</h3>
							<p className="text-gray-400">{card.description}</p>
						</motion.div>
					))}
				</div>

				{cards.length === 4 && (
					<div className="flex justify-center mt-8">
						<motion.button
							className="bg-green-900/30 hover:bg-green-800/50 text-white px-6 py-3 rounded-full font-medium transition-colors"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							Become a member
						</motion.button>
					</div>
				)}
			</div>
		</section>
	);
}
