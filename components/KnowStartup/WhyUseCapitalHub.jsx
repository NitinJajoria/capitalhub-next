"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import FoxImg from "../../public/Images/know-startup/fox.png";
import ExclusiveImg from "../../public/Images/know-startup/exclusive.png";

const WhyUseCapitalHub = () => {
	return (
		<div className="max-w-6xl mx-auto">
			{/* Why Join Hustlers Club */}
			<motion.div
				className="mt-20"
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 1 }}
				viewport={{ once: true }}
				transition={{ duration: 0.8 }}
			>
				<h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
					Why Join{" "}
					<span className="text-transparent bg-gradient-to-r from-orange-600 vai-orange-600/30 to-white bg-clip-text">
						Hustlers Club?
					</span>
				</h2>

				<div className="flex flex-col items-center gap-6 mb-12">
          {/* Add noise to image */}
          {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div> */}
					<Image
						src={FoxImg.src}
						alt="Events"
						width={400}
						height={300}
						className="w-full h-auto object-cover rounded-xl"
					/>
					{/* Star SVG */}
					{/* <div className="w-32 h-32">
						<svg
							viewBox="0 0 100 100"
							className="w-full h-full text-orange-500"
						>
							<path
								d="M50,20 L60,35 L80,40 L65,55 L70,75 L50,65 L30,75 L35,55 L20,40 L40,35 Z"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							/>
						</svg>
					</div> */}
					<p className="text-xl text-gray-300 max-w-3xl text-center">
						Hustlers Club gives you all the tools and support you need to take
						your startup to the next level.
					</p>
				</div>

				<div className="bg-[#0D0D0D] border border-orange-500/30 rounded-xl p-6 mb-12">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						<div>
							<h3 className="text-2xl font-bold mb-4 text-white">
								Exclusive webinars and Events
							</h3>
							<p className="text-gray-300 mb-6">
								Learn from top investors and founders. These invite-only
								sessions will help you sharpen your growth strategies.
							</p>
							<Button
								variant="outline"
								className="border-orange-500 text-orange-500 hover:bg-orange-500/10"
							>
								Buy Now
							</Button>
						</div>
						<div className="bg-[#111111] rounded-lg overflow-hidden">
							<Image
								src={ExclusiveImg.src}
								alt="Events"
								width={400}
								height={300}
								className="w-full h-auto object-cover rounded-xl"
							/>
						</div>
					</div>

					<div className="mt-8">
						<h3 className="text-2xl font-bold mb-4 text-white">
							1 : 1 Discussions with Experts
						</h3>
						<p className="text-gray-300">
							Book private sessions with industry leaders who can offer insights
							on fundraising, business strategy, and growth.
						</p>
					</div>
				</div>

				<div className="flex justify-center">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 1.1, duration: 0.8 }}
					>
						<motion.button
							className="bg-gray-900/60 hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							Join Hustlers Club Now
						</motion.button>
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
};

export default WhyUseCapitalHub;
