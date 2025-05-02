"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Link, Search, Smile } from "lucide-react";
import Image from "next/image";
import map from "@/public/Images/Home/map.png";
import AnimatedBackground from "@/components/Shared/AnimatedBg";

export function FundraisingStepsSection() {
	const [hoveredCardIndex, setHoveredCardIndex] = useState(null);
	const steps = [
		{
			number: 1,
			title: "Build Your One Link",
			description:
				"Connect with a vibrant community of founders, investors, and mentors to build lasting relationships and expand your reach.",
			icon: Link,
		},
		{
			number: 2,
			title: "Explore & Add Investors",
			description:
				"Connect with a vibrant community of founders, investors, and mentors to build lasting relationships and expand your reach.",
			icon: Search,
		},
		{
			number: 3,
			title: "Launch Your Campaign",
			description:
				"Connect with a vibrant community of founders, investors, and mentors to build lasting relationships and expand your reach.",
			icon: Smile,
		},
	];

	return (
		<section className="py-20 relative overflow-hidden">
			<div className="absolute inset-0 bg-linear-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div>

			{/* Grid background */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px] z-0"></div>

			<div className="relative z-10">
				<motion.div
					className="text-center mb-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Raise investments in just three steps
					</h2>
					<p className="text-gray-400 max-w-3xl mx-auto">
						Driven by a dynamic team with expertise in entrepreneurship, venture
						investments, startup scaling.
					</p>
				</motion.div>

				<div className="flex justify-center mb-16">
					<div className="relative">
						<div className="flex items-center justify-between max-w-xl mx-auto">
							{steps.map((step, index) => (
								<motion.div
									key={index}
									className="relative z-10 flex flex-col items-center"
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.5, delay: index * 0.2 }}
									viewport={{ once: true }}
								>
									<div className="w-16 h-16 rounded-xl bg-black border border-orange-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(255,100,50,0.3)]">
										<step.icon className="w-6 h-6 text-orange-500 drop-shadow-lg drop-shadow-orange-500/50" />
									</div>
									<div className="mt-2 text-center max-w-[100px]">
										<div className="text-sm text-gray-400">{step.title}</div>
									</div>
								</motion.div>
							))}
						</div>

						{/* Connecting lines */}
						<div className="absolute top-8 left-[calc(16.67%+16px)] right-[calc(16.67%+16px)] h-0.5 bg-linear-to-r from-orange-500/70 to-orange-500/70 z-0">
							<div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full"></div>
							<div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full"></div>
							<div className="absolute left-1/2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full"></div>
						</div>
					</div>
				</div>

				<div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
					{steps.map((step, index) => (
						<motion.div
							key={index}
							className="bg-black/40 border border-gray-800 rounded-xl overflow-hidden"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.2 }}
							viewport={{ once: true }}
							whileHover={{
								y: -5,
								borderColor: "rgba(249, 115, 22, 0.3)",
								transition: { duration: 0.3 },
							}}
							onMouseEnter={() => setHoveredCardIndex(index)}
							onMouseLeave={() => setHoveredCardIndex(null)}
						>
							{hoveredCardIndex === index && (
								<>
									<AnimatedBackground />
									<div className="absolute inset-0 bg-black/40 -z-10" />
								</>
							)}

							<div className="p-6">
								<div className="text-orange-500 text-sm font-medium mb-2">
									Step {step.number}
								</div>
								<h3
									className={` font-bold mb-4  transition-all duration-700 ease-in-out ${
										hoveredCardIndex === index ? "text-2xl" : "text-xl"
									}`}
								>
									{step.title}
								</h3>
								<p
									className={`text-gray-400  mb-6 transition-all duration-700 ease-in-out ${
										hoveredCardIndex === index ? "text-base " : "text-sm"
									}`}
								>
									{step.description}
								</p>

								<Image
									src={map}
									alt="Map Image"
									width={80}
									height={80}
									className={`w-[215px] h-[310px] object-cover ml-auto transition-all duration-700 ease-in-out ${
										hoveredCardIndex === index ? "mr-5" : "mr-0"
									}`}
								/>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
