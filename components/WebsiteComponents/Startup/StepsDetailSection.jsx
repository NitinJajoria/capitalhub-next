"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link, Search, Smile } from "lucide-react";
import step1Img from "@/public/Images/StartUp/step1Img.png";
import step2Img from "@/public/Images/StartUp/step2Img.png";
import step3Img from "@/public/Images/StartUp/step3Img.png";
import CustomButton from "@/components/Shared/CustomButton";

export default function StepsDetailSection() {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.2 });

	const steps = [
		{
			number: 1,
			title: "Create One Link",
			description:
				"Create a comprehensive profile with all essential details — including 32+ documents, team details, and financials — and generate a single shareable link.",
			icon: Link,
			image: step1Img.src,
			buttonText: "Join Now",
		},
		{
			number: 2,
			title: "Explore and Add Investors",
			description: "",
			icon: Search,
			image: step2Img.src,
			bullets: [
				"Search through our database of 1000+ angel investors and 250+ VCs.",
				"Use smart filters to find the most relevant investors for your industry and stage.",
				"Add them to your personal investor list.",
			],
			buttonText: "Learn More",
		},
		{
			number: 3,
			title: "Launch Your Campaign",
			description: "",
			icon: Smile,
			image: step3Img.src,
			bullets: [
				"Select the list of investors.",
				"Choose from 12+ professionally designed outreach templates (cold outreach, follow-ups, warm introductions, and more).",
				"Click Send — and reach out to investors instantly!",
			],
			buttonText: "Learn More",
		},
	];

	return (
		<section className="py-20 px-20 relative overflow-hidden" ref={ref}>
			{/* Grid background */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px] z-0 opacity-30"></div>

			<div className="relative z-10">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Start raising funds in 3 steps
					</h2>
				</motion.div>

				<div className="flex justify-center mb-16">
					<div className="relative">
						<div className="flex items-center justify-between gap-6 max-w-xl mx-auto">
							{steps.map((step, index) => (
								<motion.div
									key={index}
									className="relative z-10 flex flex-col items-center"
									initial={{ opacity: 0, y: 20 }}
									animate={
										isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
									}
									transition={{ duration: 0.5, delay: index * 0.2 }}
								>
									<div
										className={`w-16 h-16 rounded-full ${
											index === 0
												? "bg-orange-500"
												: index === 1
												? "bg-purple-500"
												: "bg-pink-500"
										} flex items-center justify-center shadow-lg`}
									>
										<step.icon className="w-6 h-6 text-black" />
									</div>
									<div className="mt-2 text-center max-w-[200px]">
										<div className="text-sm text-gray-400">{step.title}</div>
									</div>
								</motion.div>
							))}
						</div>

						{/* Connecting lines */}
						<div className="absolute top-8 left-[calc(10%+16px)] right-[calc(10%+16px)] h-0.5 bg-gradient-to-r from-orange-500 via-purple-500 to-pink-500 z-0">
							<div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-orange-500 rounded-full"></div>
							<div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-pink-500 rounded-full"></div>
							<div className="absolute left-1/2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-purple-500 rounded-full"></div>
						</div>
					</div>
				</div>

				{steps.map((step, index) => (
					<motion.div
						key={index}
						className={`mb-24 ${
							index % 2 === 1 ? "md:flex-row-reverse" : ""
						} flex flex-col md:flex-row items-center gap-8`}
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
						viewport={{ once: true, amount: 0.3 }}
					>
						<div className="flex-1">
							<div className="text-5xl lg:text-[80px] font-extrabold text-transparent bg-linear-to-b from-[#FD5901] to-[#0000001A] bg-clip-text mb-4">
								{step.number}
							</div>
							<h3 className="text-2xl md:text-3xl font-bold mb-4">
								{step.title}
							</h3>
							{step.description && (
								<p className="text-gray-400 mb-6">{step.description}</p>
							)}
							{step.bullets && (
								<ul className="space-y-2 mb-6">
									{step.bullets.map((bullet, i) => (
										<li key={i} className="flex items-start">
											<span className="text-orange-500 mr-2">•</span>
											<span className="text-gray-400">{bullet}</span>
										</li>
									))}
								</ul>
							)}
							<Button
								className={` bg-orange-500 hover:bg-orange-600text-white rounded-full curser`}
							>
								{step.buttonText}
							</Button>
						</div>
						<div className="flex-1 overflow-hidden">
							<Image
								src={step.image}
								alt={step.title}
								width={300}
								height={300}
								className="w-full h-auto"
							/>
						</div>
					</motion.div>
				))}

				<motion.div
					className="text-center mt-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h3 className="text-2xl md:text-3xl font-bold mb-6">
						It's that simple! Start raising funds today.
					</h3>
					<CustomButton label="Get Started Now" background="bg-black/50" />
				</motion.div>
			</div>
		</section>
	);
}
