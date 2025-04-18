"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import videocard from "@/public/Images/Home/video-card.png";

export function CapitalHubSection() {
	const [isHovered, setIsHovered] = useState(false);
	return (
		<section className="py-10 relative overflow-hidden">
			{/* <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div> */}

			<div className="relative z-10">
				<motion.div
					className="text-center mb-12 ThreeCircularBg"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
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
							<span className="text-gray-700 transition-all duration-700">
								CAPITAL HUB
							</span>
							{isHovered && (
								<span className="absolute inset-0 bg-gradient-to-r from-[#FD5901] via-[#80FBFF]  to-[#FFB951] bg-clip-text text-transparent transition-all duration-700">
									CAPITAL HUB
								</span>
							)}
						</span>
					</motion.h2>
					<h3 className="text-2xl md:text-3xl font-bold mb-4">Who We Are?</h3>
					<p className="text-gray-400 max-w-3xl mx-auto">
						The Capital Hub team comprises exceptional individuals with a
						diverse range of expertise, spanning investment banking, startup
						management, software development, advisory services, and more.
					</p>
				</motion.div>

				<motion.div
					className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					viewport={{ once: true }}
					whileHover={{ scale: 1.02 }}
				>
					<div
						className="relative cursor-pointer overflow-hidden rounded-xl"
						onClick={() => setIsPlaying(true)}
					>
						<Image
							src={videocard}
							alt="Video Thumbnail"
							className="w-full rounded-xl shadow-lg"
						/>
						<div className="absolute inset-0 flex items-center justify-center">
							<motion.div
								className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(255,100,50,0.3)]"
								initial={{ scale: 1 }}
								animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
								transition={{ repeat: Infinity, duration: 1.5 }}
							>
								<svg
									className="w-10 h-10 text-white"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M8 5v14l11-7z" />
								</svg>
							</motion.div>
						</div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
