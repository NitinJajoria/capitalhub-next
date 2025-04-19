"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function EmpowerStartup({ handleAction }) {
	const container = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	};

	const item = {
		hidden: { opacity: 0, y: 20 },
		show: { opacity: 1, y: 0 },
	};

	return (
		<section className="py-16 px-4 relative">
			{/* Grid background */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>

			<div className="max-w-6xl mx-auto relative z-10">
				<motion.h1
					className="text-3xl md:text-4xl font-bold mb-12 text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					Empower Your Starting with Game - Changing Resources
				</motion.h1>

				<motion.div
					className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16"
					variants={container}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
				>
					<motion.div variants={item}>
						<div className="h-full bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all">
							<h5 className="text-xl font-bold mb-4 text-white">
								Comprehensive GTM Strategy Template
							</h5>
							<p className="text-gray-300">
								Launch your product with ease using our GTM strategy template to
								define your audience, channels, and sales approach fro success.
							</p>
						</div>
					</motion.div>

					<motion.div variants={item}>
						<div className="h-full bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all">
							<h5 className="text-xl font-bold mb-4 text-white">
								Pre-Built Sales templates
							</h5>
							<p className="text-gray-300">
								Enhance your sales with ready-to-use templates, including
								lead-gen scripts and email sequences, to streamline processes
								and drive faster growth.
							</p>
						</div>
					</motion.div>

					<motion.div variants={item}>
						<div className="h-full bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all">
							<h5 className="text-xl font-bold mb-4 text-white">
								Financial Modeling template
							</h5>
							<p className="text-gray-300">
								Take control of your finances with a robust template to forecast
								revenue, manage expenses, and track cash flow, helping you
								attract investors.
							</p>
						</div>
					</motion.div>

					<motion.div variants={item}>
						<div className="h-full bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all">
							<h5 className="text-xl font-bold mb-4 text-white">
								Investor-Ready pitch Deck Template
							</h5>
							<p className="text-gray-300">
								Create a compelling pitch that highlights your startup&apos;s
								strengths, opportunities, and financials to captivate investors.
							</p>
						</div>
					</motion.div>
				</motion.div>

				<motion.div
					variants={item}
					className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all mb-16"
				>
					<h5 className="text-xl font-bold mb-4 text-white">
						Premium Investor network
					</h5>
					<p className="text-gray-300">
						Connect with 500+ VCs and 1000+ Angel Investors, filtered by sector,
						region, and investment stage, to secure the right funding for your
						startup.
					</p>
				</motion.div>

				<motion.div
					className="max-w-3xl mx-auto"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
					<div className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-8 text-center">
						<h3 className="text-2xl font-bold mb-4 text-gray-200">
							Get Premium Access for Only
						</h3>
						<div className="text-4xl md:text-5xl font-bold mb-6 text-orange-500">
							<span className="text-xl align-top">INR</span> 1,999
						</div>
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
								Unlock Your Growth Now
							</motion.button>
						</motion.div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
