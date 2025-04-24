"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CustomButton from "@/components/Shared/CustomButton";

export default function ThreeStepsSection() {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.3 });

	const steps = [
		{
			number: 1,
			title: "Create Onelink",
			description: "Build a single link with all key details.",
			icon: "⚡",
			color: "text-orange-500",
		},
		{
			number: 2,
			title: "Search for Investors",
			description: "Filter and add to your investor list",
			icon: "🔍",
			color: "text-orange-500",
		},
		{
			number: 3,
			title: "Campaign",
			description: "Send emails and get responses in real-time.",
			icon: "📣",
			color: "text-orange-500",
		},
	];

	return (
		<section className="py-20 relative overflow-hidden">
			{/* Background elements */}
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<div className="max-w-5xl mx-auto">
					{/* Top section with video embedded */}
					<motion.div
						ref={ref}
						className="bg-black/30 border border-orange-900/20 rounded-2xl p-6 md:p-8 overflow-hidden relative shadow-[0_0_20px_rgba(253,89,1,0.2)]"
						initial={{ opacity: 0, y: 50 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
					>
						{/* Video container */}
						<motion.div
							className="flex justify-center"
							initial={{ scale: 0 }}
							animate={isInView ? { scale: 1 } : { scale: 0 }}
							transition={{
								duration: 0.5,
								delay: 0.5,
								type: "spring",
								stiffness: 200,
							}}
						>
							<div className="w-full max-w-5xl mx-auto">
								<div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
									<iframe
										className="absolute top-0 left-0 w-full h-full rounded-lg"
										src="https://www.youtube.com/embed/8CaDC1HpTE8"
										title="Fundraising Guide"
										allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
										allowFullScreen
									></iframe>
								</div>
							</div>
						</motion.div>
					</motion.div>

					{/* Steps section */}
					<div className="mt-20">
						<motion.h2
							className="text-3xl md:text-5xl font-bold mb-12 text-center"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
							viewport={{ once: true }}
						>
							Raise Funds in Just{" "}
							<span className="text-transparent bg-linear-to-r from-orange-500 to-orange-200 bg-clip-text">3 Easy Steps</span>
						</motion.h2>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							{steps.map((step, index) => (
								<motion.div
									key={index}
									className="bg-black/30 border border-orange-900/20 rounded-lg p-6"
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.5, delay: index * 0.1 }}
									viewport={{ once: true }}
									whileHover={{
										scale: 1.03,
										boxShadow: "0 0 15px rgba(253, 89, 1, 0.2)",
									}}
								>
									<div className="flex items-center mb-4">
										<span className={`${step.color} font-bold mr-2`}>
											{step.number}.
										</span>
										<span className="font-bold">{step.title}</span>
										<span className="ml-2">{step.icon}</span>
									</div>
									<p className="text-gray-400 text-left">{step.description}</p>
								</motion.div>
							))}
						</div>

						{/* CTA Button */}
						<motion.div
							className="flex justify-center mt-12"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.3 }}
							viewport={{ once: true }}
						>
							<CustomButton
								label="Join now to raise funds like a pro"
								background="bg-black/50"
								className="px-8 py-3 rounded-full hover:bg-black/70 transition-colors duration-300"
							/>
						</motion.div>
					</div>
				</div>
			</div>
		</section>
	);
}
