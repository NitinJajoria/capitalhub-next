"use client";

import { motion } from "framer-motion";
import {
	Lightbulb,
	MessageSquare,
	TrendingUp,
	FolderSearch,
} from "lucide-react";
import CustomButton from "@/components/Shared/CustomButton";
import Image from "next/image";
import StartupSpotlightBg from "@/public/Images/Startup-Spotlight/StartupSpotlightBg.png";

export default function StartupSection() {
	const stageButtons = [
		{ name: "IDEA", icon: "⚡" },
		{ name: "EARLY", icon: "🚀" },
		{ name: "GROWTH", icon: "📈" },
	];

	return (
		<section className="py-20 relative overflow-hidden bg-black">
			<div className="container mx-auto px-4 relative z-10">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-center mb-12"
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-2">
						Got a{" "}
						<span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-white">
							Startup?
						</span>
					</h2>
					<p className="text-gray-400 mb-8">Then it's time to prove it.</p>
					<p className="text-gray-300 max-w-3xl mx-auto">
						You're not just building a product — you're building a legacy. Let
						the world test it, challenge it, and cheer it on.
					</p>
				</motion.div>

				<div className="flex flex-col items-center max-w-4xl mx-auto p-8 border border-gray-800 rounded-2xl mb-16 bg-linear-to-b from-[#33302E] to-[#000000]">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.1 }}
							viewport={{ once: true }}
							// className="bg-gray-900/50 p-6 rounded-lg border border-gray-800"
						>
							<div className="flex justify-center mb-4">
								<div className="w-12 h-12 rounded-full bg-orange-900/30 flex items-center justify-center">
									<Lightbulb className="h-6 w-6 text-orange-500" />
								</div>
							</div>
							<h3 className="text-center text-lg font-semibold mb-2 text-orange-500">
								Validate your idea
							</h3>
							<p className="text-center text-gray-400 text-sm">
								with community-driven reviews
							</p>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							viewport={{ once: true }}
							// className="bg-gray-900/50 p-6 rounded-lg border border-gray-800"
						>
							<div className="flex justify-center mb-4">
								<div className="w-12 h-12 rounded-full bg-orange-900/30 flex items-center justify-center">
									<MessageSquare className="h-6 w-6 text-orange-500" />
								</div>
							</div>
							<h3 className="text-center text-lg font-semibold mb-2 text-orange-500">
								Get direct feedback
							</h3>
							<p className="text-center text-gray-400 text-sm">
								from investors and early adopters
							</p>
						</motion.div>

						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.3 }}
							viewport={{ once: true }}
							// className="bg-gray-900/50 p-6 rounded-lg border border-gray-800"
						>
							<div className="flex justify-center mb-4">
								<div className="w-12 h-12 rounded-full bg-orange-900/30 flex items-center justify-center">
									<TrendingUp className="h-6 w-6 text-orange-500" />
								</div>
							</div>
							<h3 className="text-center text-lg font-semibold mb-2 text-orange-500">
								Top 3 Startups Get Funding
							</h3>
							<p className="text-center text-gray-400 text-sm">
								up to ₹1 Crore
							</p>
						</motion.div>
					</div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.4 }}
						viewport={{ once: true }}
						className="text-center"
					>
						<div className="flex justify-center mb-4">
							<div className="w-12 h-12 rounded-full bg-orange-900/30 flex items-center justify-center">
								<FolderSearch className="h-6 w-6 text-orange-500" />
							</div>
						</div>
						<h3 className="text-xl font-semibold mb-2 text-orange-500">
							Climb the leaderboard
						</h3>
						<p className="text-gray-400 text-sm mb-6">
							across three competitive stages:
						</p>

						<div className="flex justify-center gap-4">
							{stageButtons.map((stage, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, scale: 0.8 }}
									whileInView={{ opacity: 1, scale: 1 }}
									transition={{ duration: 0.5 }}
									viewport={{ once: true }}
									whileHover={{ y: -5 }}
									className="px-4 py-2 border-t-2 border-green-500/80 border-t-green-600 hover:bg-linear-to-b from-transparent to-green-600/20 hover:border-b-green-600 hover:border-b-2 hover:border-t-gray-800 rounded-full bg-black/50 text-sm font-medium transition-all duration-600 ease-in-out cursor-pointer"
								>
									{stage.name} {stage.icon}
								</motion.div>
							))}
						</div>
					</motion.div>
				</div>

				<div className="relative mb-12">
					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						transition={{ duration: 1 }}
						viewport={{ once: true }}
						className="flex justify-center items-center"
					>
						<Image
							src={StartupSpotlightBg.src}
							alt="Startup Spotlight"
							className="w-[70%] h-auto object-contain"
							width={1000}
							height={1000}
						/>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-center mb-8"
				>
					<h2 className="text-3xl font-bold mb-6">
						Don't Just Build. Battle for the{" "}
						<span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 via-orange-400 to-white">
							Spotlight
						</span>
						.
					</h2>
					<div className="flex justify-center">
						<CustomButton label="Apply Now" />
					</div>
				</motion.div>
			</div>
		</section>
	);
}
