"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, Users } from "lucide-react";
import AnimatedHeroBackground from "@/components/Shared/AnimatedHeroBackground";
import caplogo from "@/public/Images/Home/caplogo.png";
import TrustedUsers from "@/components/Shared/TrustedUsers";

export function HomeSection() {
	return (
		<section className="relative min-h-screen flex flex-col items-center justify-center py-10 pb-20 overflow-hidden">
			{/* Animated background */}
			<AnimatedHeroBackground />
			<div className="absolute inset-0 bg-black/40 -z-10" />
			<div className="w-full h-full bg-gradient absolute bottom-0 left-0 -z-10" />

			{/* Trusted by users */}
			<TrustedUsers
				className="my-8"
				countColor="text-orange-500"
				animationDelay={0.1}
			/>

			{/* Main heading */}
			<div className="container relative z-10 text-center px-4 mb-12">
				<h1 className="text-5xl md:text-6xl font-bold mb-6">
					Networking Platform Built <br /> for{" "}
					<span className="bg-linear-to-r from-orange-600 via-white to-orange-600 text-transparent bg-clip-text">
						Startups & Investors
					</span>
				</h1>

				<p className="text-lg text-gray-300 max-w-3xl mx-auto">
					Welcome to The Capital Hub, Our integrated platform, where investors,
					startups, and professionals come together to unlock new opportunities
					and build meaningful connections.
				</p>
			</div>

			{/* Feature cards */}
			<div className="max-w-[80%] container grid grid-cols-1 md:grid-cols-3 items-center relative z-10">
				<div>
					<motion.div
						className="p-6 rounded-xl border border-orange-900/30 bg-black/60 hover:bg-[rgba(255,117,43,0.2)] transition-all duration-300"
						whileHover={{ y: -5 }}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<div className="w-10 h-10 rounded-full bg-orange-900/30 flex items-center justify-center mb-4">
							<Users className="w-5 h-5 text-orange-400" />
						</div>
						<h3 className="text-lg font-semibold mb-2">Startup</h3>
						<p className="text-sm text-gray-400 mb-4">
							An anonymous description of your startup to get the investor
							interested
						</p>
						<div className="flex flex-wrap gap-2 mb-4">
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								EdTech
							</span>
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								Rs. 10 Cr Revenue
							</span>
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								150k
							</span>
						</div>
						<div className="flex flex-wrap gap-2 mb-4">
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								2.2 Years Old
							</span>
						</div>
						<Button
							variant="outline"
							className="w-full bg-black/60 hover:bg-linear-to-b from-orange-600/70 to-orange-400/50 text-white px-6 py-3 rounded-xl font-medium shadow-inne"
						>
							Startup
						</Button>
					</motion.div>
				</div>

				<div className="">
					{/* Register Now Card */}
					<div className="w-full flex flex-col items-center justify-center bg-transparent border-none">
						<div className="relative z-10 flex justify-center mt-8">
							<motion.div
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.5 }}
								viewport={{ once: true }}
							>
								<motion.button
									className="bg-black/60 hover:bg-linear-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									Get Started
								</motion.button>
							</motion.div>
						</div>

						<div className="relative w-full h-[100px] flex justify-center items-center  my-6">
							{/* <div className="absolute w-full h-0.5 bg-linear-to-r from-gray-500/70 to-gray-500/70 z-0"></div> */}
							<div className="absolute w-full border-t-8 border-dashed border-gray-500/70 z-0"></div>
							<Image
								src={caplogo}
								alt="Capital Hub Logo"
								width={80}
								height={80}
								className="w-20 h-20 flex items-center justify-center z-10 hover:scale-120 transition-all duration-600 cursor-pointer"
							/>
						</div>

						<div className="relative z-10 flex justify-center">
							<motion.div
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.5 }}
								viewport={{ once: true }}
							>
								<motion.button
									className="bg-black/60 hover:bg-linear-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									Register Now as
								</motion.button>
							</motion.div>
						</div>
					</div>
				</div>

				<div>
					<motion.div
						className="p-6 rounded-xl border border-green-900/30 bg-black/60 hover:bg-[rgba(127,199,154,0.2)] transition-all duration-300"
						whileHover={{ y: -5 }}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						<div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center mb-4">
							<Search className="w-5 h-5 text-green-400" />
						</div>
						<h3 className="text-lg font-semibold mb-2">Investor</h3>
						<p className="text-sm text-gray-400 mb-4">
							Define your guardrails and create mandates to discover the right
							companies
						</p>
						<div className="flex flex-wrap gap-2 mb-4">
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								EdTech
							</span>
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								Rs. 10 Cr Revenue
							</span>
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								150k
							</span>
						</div>
						<div className="flex flex-wrap gap-2 mb-4">
							<span className="bg-black/60 text-xs px-3 py-1 rounded-full">
								2.2 Years Old
							</span>
						</div>
						<Button
							variant="outline"
							className="w-full bg-black/60 hover:bg-linear-to-b from-green-600/70 to-green-400/50 text-white px-6 py-3 rounded-xl font-medium shadow-inne"
						>
							Investor
						</Button>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
