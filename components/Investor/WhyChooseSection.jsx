"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play } from "lucide-react";
import videocard from "../../public/Images/Home/video-card.png";

export function WhyChooseSection() {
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
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Why Choose Capital Hub?
					</h2>
					<p className="text-gray-400 max-w-2xl mx-auto">
						We bring you curated investment opportunities, powerful insights,
						and a seamless experience.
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
						{/* rgb(34 197 94 / 0.5) */}
						<div className="absolute inset-0 flex items-center justify-center">
							<motion.div
								className="bg-green-600 w-20 h-20 rounded-full flex items-center justify-center shadow-md shadow-green-500/50"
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
