"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export default function ImageCarousel() {
	return (
		<section className="py-16 px-4 bg-black">
			<motion.div
				className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
			>
				{/* Startup Card */}
				<motion.div
					className="w-full md:w-5/12"
					initial={{ opacity: 0, x: -50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.3, duration: 0.8 }}
				>
					<div className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-6">
						<div className="flex items-center gap-4 mb-4">
							<div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="text-white"
								>
									<path d="m2 9 3-3 3 3" />
									<path d="M13 18H7a2 2 0 0 1-2-2V6" />
									<path d="m22 9-3-3-3 3" />
									<path d="M11 18h6a2 2 0 0 0 2-2V6" />
								</svg>
							</div>
							<div>
								<h3 className="text-xl font-bold">Startup</h3>
								<Badge
									variant="outline"
									className="bg-green-500/20 text-green-400 border-green-500/30"
								>
									Verified
								</Badge>
							</div>
						</div>

						<p className="text-gray-400 mb-4">
							An anonymous description of your startup to get the investor
							interested
						</p>

						<div className="flex flex-wrap gap-2 mb-4">
							<Badge variant="secondary" className="bg-[#111111]">
								EdTech
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								4.5 Years Old
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								₹5 Cr Revenue
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								150K Users
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								EBITDA Positive
							</Badge>
						</div>

						<div className="text-green-400 flex items-center">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="mr-2"
							>
								<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
								<polyline points="22 4 12 14.01 9 11.01" />
							</svg>
							Connected with Investor
						</div>
					</div>
				</motion.div>

				{/* Connector */}
				<motion.div
					className="flex md:flex-col items-center justify-center"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.6, duration: 0.8 }}
				>
					<div className="hidden md:block h-px md:h-20 w-20 md:w-px bg-orange-500/50"></div>
					<div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center my-2">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="text-white"
						>
							<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
							<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
						</svg>
					</div>
					<div className="hidden md:block h-px md:h-20 w-20 md:w-px bg-orange-500/50"></div>
				</motion.div>

				{/* Investor Card */}
				<motion.div
					className="w-full md:w-5/12"
					initial={{ opacity: 0, x: 50 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.3, duration: 0.8 }}
				>
					<div className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-6">
						<div className="flex items-center gap-4 mb-4">
							<div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="text-white"
								>
									<path d="M20.91 8.84 8.56 2.23a1.93 1.93 0 0 0-1.81 0L3.1 4.13a2.12 2.12 0 0 0-.05 3.69l12.22 6.93a2 2 0 0 0 1.94 0L21 12.51a2.12 2.12 0 0 0-.09-3.67Z" />
									<path d="m3.09 8.84 12.35-6.61a1.93 1.93 0 0 1 1.81 0l3.65 1.9a2.12 2.12 0 0 1 .1 3.69L8.73 14.75a2 2 0 0 1-1.94 0L3 12.51a2.12 2.12 0 0 1 .09-3.67Z" />
									<line x1="12" y1="22" x2="12" y2="13" />
									<path d="M20 13.5v3.37a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13.5" />
								</svg>
							</div>
							<div>
								<h3 className="text-xl font-bold">Investor</h3>
								<Badge
									variant="outline"
									className="bg-green-500/20 text-green-400 border-green-500/30"
								>
									Verified
								</Badge>
							</div>
						</div>

						<p className="text-gray-400 mb-4">
							Define your guardrails and create mandates to discover companies
						</p>

						<div className="flex flex-wrap gap-2 mb-4">
							<Badge variant="secondary" className="bg-[#111111]">
								EdTech
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								Fintech
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								Operational - 3 years +
							</Badge>
							<Badge variant="secondary" className="bg-[#111111]">
								Revenue – ₹1 crore – ₹10 crore
							</Badge>
						</div>

						<div className="text-green-400 flex items-center">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="mr-2"
							>
								<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
								<polyline points="22 4 12 14.01 9 11.01" />
							</svg>
							Connected with Company
						</div>
					</div>
				</motion.div>
			</motion.div>
		</section>
	);
}
