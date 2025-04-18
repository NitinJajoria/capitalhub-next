"use client";

import { motion } from "framer-motion";

export function InvestorNetwork() {
	const stats = [
		{
			number: "1,100+",
			label: "Verified Startups",
			description:
				"Discover over 1100 verified startups across various sectors.",
		},
		{
			number: "₹3,000Cr+",
			label: "in Deal Value",
			description:
				"Startups listed have a cumulative valuation of over ₹3000 crores",
		},
		{
			number: "500+",
			label: "Verified Investors",
			description:
				"Our network of over 500 verified strategic investors and funds means we have the connections to find the perfect fit",
		},
		{
			number: "600+",
			label: "Conversations Facilitated",
			description:
				"We have facilitated over 600 conversations between startups and investors",
		},
	];

	return (
		<section className="py-20 px-8 relative overflow-hidden max-w-[95%] mx-auto">
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,100,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
					<motion.div
						className="mb-6 md:mb-0"
						initial={{ opacity: 0, x: -20 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
					>
						<h2 className="text-3xl md:text-4xl font-bold">
							Join a Thriving Investor Network
						</h2>
						<p className="text-gray-400 max-w-xl mt-2">
							Be part of an exclusive investor circle that connects,
							collaborates, and fuels the future of entrepreneurship.
						</p>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 20 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
					>
						<motion.button
							className="bg-[#272727] hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-full font-medium shadow-inner"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							Invest Now
						</motion.button>
					</motion.div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{stats.map((stat, index) => (
						<motion.div
							key={index}
							className="p-6"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
						>
							<h3 className="text-4xl font-bold mb-2">{stat.number}</h3>
							<div className="text-sm font-medium text-gray-400 mb-2">
								{stat.label}
							</div>
							<p className="text-sm text-gray-500">{stat.description}</p>
						</motion.div>
					))}
				</div>

				<motion.div
					className="mt-20 text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h2 className="text-3xl font-bold mb-12">
						Trusted by the best{" "}
						<span className="text-green-400">investors</span>
					</h2>

					<div className="flex flex-wrap justify-center items-center gap-8">
						{["Gruhas", "DEZERY INNOVATION FUND", "A"].map((logo, index) => (
							<motion.div
								key={index}
								className="text-xl md:text-2xl font-bold text-gray-500 hover:text-gray-300 transition-colors"
								whileHover={{ scale: 1.05 }}
							>
								{logo}
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
}
