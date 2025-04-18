"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function StartupSection() {
	const [highlightedCard, setHighlightedCard] = useState(null);
	const features = [
		{
			title: "Exclusive Webinars & Events",
			description:
				"Gain insider knowledge from top investors and founders through events designed to help you scale your busines",
		},
		{
			title: "1:1 Discussions with Experts",
			description:
				"Book personalized sessions with industry leaders for insights on fundraising, growth strategies, and business",
		},
		{
			title: "Powerful Networking Opportunities",
			description:
				"Build meaningful connections with like-minded entrepreneurs, investors, and mentors to unlock new partnerships and opportunities.",
		},
		{
			title: "Growthive for Mentors",
			description:
				"Elevate client interactions with our user-friendly management tools.",
			highlight: true,
		},
	];

	return (
		<section className="py-20 relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<div className="max-w-4xl mx-auto">
					<motion.div
						className="mb-12"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
					>
						<h2 className="text-3xl md:text-4xl font-bold mb-4">
							Ready to Elevate
							<span className="bg-gradient-to-r from-white to-orange-500 bg-clip-text text-transparent">
								Your Startup?
							</span>
						</h2>
						<p className="text-xl text-gray-300 mb-4">
							Join our Private community of Founders and angel investors across
							India
						</p>
						<p className="text-gray-400">
							Hustlers Club provides all the tools, connections, and support you
							need to elevate your startup
						</p>
					</motion.div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{features.map((feature, index) => (
							<motion.div
								key={index}
								className={`p-6 rounded-xl transition-all duration-300 ${
									highlightedCard === index
										? "bg-gradient-to-br from-orange-900/20 to-black border border-orange-900/30 border-l-4 border-l-orange-800"
										: "border-none border border-transparent border-l-4 border-l-transparent"
								}`}
								initial={{
									opacity: 0,
									x: highlightedCard === index ? 0 : 20,
									y: highlightedCard === index ? 0 : 20,
								}}
								whileInView={{ opacity: 1, x: 0, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								onMouseEnter={() => setHighlightedCard(index)}
								onMouseLeave={() => setHighlightedCard(null)}
							>
								<h3
									className={`text-xl font-bold mb-2 transition-colors duration-300 ${
										highlightedCard === index ? "text-orange-400" : "text-white"
									}`}
								>
									{feature.title}
								</h3>
								<p className="text-gray-400 text-sm">{feature.description}</p>
							</motion.div>
						))}
					</div>

					<div className="flex justify-center mt-10">
						<motion.button
							className="bg-[#272727] hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							Join Now
						</motion.button>
					</div>
				</div>
			</div>
		</section>
	);
}
