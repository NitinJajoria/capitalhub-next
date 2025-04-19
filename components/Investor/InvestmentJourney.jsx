"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function InvestmentJourney() {
	const [highlightedCard, setHighlightedCard] = useState(null);
	const steps = [
		{
			number: 1,
			title: "Sign Up – Set up your investor profile in minutes.",
		},
		{
			number: 2,
			title: "Browse Live Deals – Get exclusive access to vetted startups.",
		},
		{
			number: 3,
			title:
				"Connect & Invest – Engage with founders and fund high-growth ventures.",
		},
	];

	return (
		<section className="py-20 relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,100,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<motion.div
					className="text-center mb-8"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-2">
						Seamless{" "}
						<span className="bg-gradient-to-r from-white to-green-500 text-transparent bg-clip-text">
							Investment Journey
						</span>
					</h2>
					<p className="text-gray-400">
						1000+ Angel Investors | 250+ VCs | Verified Startup Profiles
					</p>
				</motion.div>

				<motion.div
					className="max-w-4xl mx-auto bg-gray-900/30 rounded-xl p-8 border border-gray-800"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					viewport={{ once: true }}
				>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{steps.map((step, index) => (
							<motion.div
								key={index}
								className={`p-6 rounded-xl transition-all duration-300 ${
									highlightedCard === index
										? "bg-gradient-to-r from-gray-900/50 to-green-900/20 border-l-4 border-green-400"
										: "bg-gray-900/50"
								} ${index === 2 ? "md:col-span-2" : ""}`}
								initial={{
									opacity: 0,
									x: highlightedCard === index ? 0 : 20,
									y: highlightedCard === index ? 0 : 20,
								}}
								whileInView={{ opacity: 1, x: 0, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								whileHover={{
									backgroundColor:
										highlightedCard === index
											? "rgba(0, 50, 20, 0.2)"
											: "rgba(20, 20, 20, 0.5)",
								}}
								onMouseEnter={() => setHighlightedCard(index)}
								onMouseLeave={() => setHighlightedCard(null)}
							>
								<div className="mb-2 text-sm font-medium text-gray-400">
									Step {step.number}
								</div>
								<h3
									className={`text-lg font-semibold ${
										highlightedCard === index ? "text-green-400" : "text-white"
									}`}
								>
									{step.title}
								</h3>
							</motion.div>
						))}
					</div>
				</motion.div>

				<div className="flex justify-center mt-10">
					<motion.button
						className="bg-green-900/30 hover:bg-green-800/50 text-white px-6 py-3 rounded-full font-medium transition-colors"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						Discover Your Next Big Investment
					</motion.button>
				</div>
			</div>
		</section>
	);
}
