"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ProcessSteps({ handleAction }) {
	const container = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
			},
		},
	};

	const item = {
		hidden: { opacity: 0, y: 20 },
		show: { opacity: 1, y: 0 },
	};

	return (
		<section className="py-16 px-4 bg-black">
			<div className="max-w-6xl mx-auto">
				<motion.h1
					className="text-3xl md:text-4xl font-bold mb-12 text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					Follow the Steps
				</motion.h1>

				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 gap-8"
					variants={container}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
				>
					{/* Step 1 */}
					<motion.div variants={item} className="step-card">
						<div className="colored-dots">
							<span></span>
						</div>
						<p className="step-number">Step 1</p>
						<div className="flex flex-col md:flex-row gap-6">
							<div className="w-full md:w-1/2">
								<h2 className="step-title">CREATE A PROFILE</h2>
								<p className="step-description">
									Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
									do eiusmod tempor incididunt ut labore et dolore magna aliqua.
									Ut enim ad minim veniam, quis nostrud
								</p>
							</div>
							<div className="w-full md:w-1/2">
								<div className="rounded-lg overflow-hidden">
									<Image
										src="/placeholder.svg?height=150&width=150"
										alt="Profile Created"
										width={150}
										height={150}
										className="w-full h-auto rounded-full bg-gray-800 p-2"
									/>
								</div>
							</div>
						</div>
					</motion.div>

					{/* Step 2 */}
					<motion.div variants={item} className="step-card">
						<div className="colored-dots">
							<span></span>
						</div>
						<p className="step-number">Step 2</p>
						<h2 className="step-title">ACCESS RESOURCES</h2>
						<p className="step-description">
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
							eiusmod tempor incAccessing the right business resources is
							critical for growth and success in today&apos;s competitive
							market.
						</p>
						<div className="grid grid-cols-2 gap-4 mt-4">
							<div className="bg-[#111111] rounded-lg p-4">
								<h3 className="font-bold mb-2">GMT</h3>
								<p className="text-xs text-gray-400">
									This document outlines how to build a market strategy for your
									startup.
								</p>
							</div>
							<div className="bg-[#111111] rounded-lg p-4">
								<h3 className="font-bold mb-2">Pitch Deck</h3>
								<p className="text-xs text-gray-400">
									This template will help you create an effective pitch for
									investors.
								</p>
							</div>
						</div>
					</motion.div>

					{/* Step 3 */}
					<motion.div variants={item} className="step-card">
						<div className="colored-dots">
							<span></span>
						</div>
						<p className="step-number">Step 3</p>
						<h2 className="step-title">BUILD DOCUMENTS WITH ONE LINK</h2>
						<p className="step-description">
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
							eiusmod tempor incAccessing
						</p>
						<div className="mt-4 bg-[#111111] rounded-lg overflow-hidden">
							<Image
								src="/placeholder.svg?height=200&width=300"
								alt="One Link Document"
								width={300}
								height={200}
								className="w-full h-auto"
							/>
						</div>
					</motion.div>

					{/* Step 4 */}
					<motion.div variants={item} className="step-card">
						<div className="colored-dots">
							<span></span>
						</div>
						<p className="step-number">Step 4</p>
						<h2 className="step-title">
							EXPLORE 1000+ INVESTORS AND 500+ VC&apos;S
						</h2>
						<p className="step-description">
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Access
							resources that help you grow efficiently.
						</p>
						<div className="mt-4 bg-[#111111] rounded-lg overflow-hidden">
							<Image
								src="/placeholder.svg?height=200&width=300"
								alt="Investor Profile"
								width={300}
								height={200}
								className="w-full h-auto"
							/>
						</div>
					</motion.div>

					{/* Step 5 */}
					<motion.div variants={item} className="step-card">
						<div className="colored-dots">
							<span></span>
						</div>
						<p className="step-number">Step 5</p>
						<h2 className="step-title">REACH OUT TO MENTORS & INVESTORS</h2>
						<div className="mt-4 bg-[#111111] rounded-lg overflow-hidden">
							<Image
								src="/placeholder.svg?height=200&width=300"
								alt="Mentors"
								width={300}
								height={200}
								className="w-full h-auto"
							/>
						</div>
						<p className="text-gray-300 mt-4">
							Gain valuable insights from industry experts and investors. Build
							your network for future growth.
						</p>
						<Button variant="secondary" className="mt-4 bg-[#111111]">
							Explore Mentors
						</Button>
					</motion.div>

					{/* Step 6 */}
					<motion.div variants={item} className="step-card">
						<div className="colored-dots">
							<span></span>
						</div>
						<p className="step-number">Step 6</p>
						<h2 className="step-title">RAISE INVESTMENTS EFFICIENTLY</h2>
						<div className="mt-4 bg-[#111111] rounded-lg overflow-hidden">
							<Image
								src="/placeholder.svg?height=200&width=300"
								alt="Investments"
								width={300}
								height={200}
								className="w-full h-auto"
							/>
						</div>
						<p className="text-gray-300 mt-4">
							Efficiently connect with investors to secure funding for your
							business.
						</p>
						<Button onClick={handleAction} className="mt-4 orange-button">
							Get Started Now
						</Button>
					</motion.div>
				</motion.div>

				{/* Finally Section */}
				<motion.div
					className="mt-20 bg-black rounded-2xl p-8"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					<div className="flex flex-col md:flex-row gap-8 items-center">
						<div className="w-full md:w-1/3">
							<div className="rounded-xl overflow-hidden bg-[#111111] p-4 flex items-center justify-center">
								<Image
									src="/placeholder.svg?height=150&width=150"
									alt="Finally"
									width={150}
									height={150}
									className="w-32 h-32"
								/>
							</div>
						</div>
						<div className="w-full md:w-2/3">
							<h3 className="text-3xl font-bold mb-4 text-orange-500">
								Finally
							</h3>
							<p className="text-gray-300 text-lg mb-6">
								Join Hustler&apos;s club to connect with like minded startups,
								angel investors and VC&apos;s in an invite only community
								powered by Capital HUB.
							</p>
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
						<div className="bg-[#111111] rounded-lg p-4">
							<div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center mb-4">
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
									<rect x="4" y="5" width="16" height="16" rx="2" />
									<line x1="16" y1="3" x2="16" y2="7" />
									<line x1="8" y1="3" x2="8" y2="7" />
									<line x1="4" y1="11" x2="20" y2="11" />
									<line x1="10" y1="16" x2="14" y2="16" />
								</svg>
							</div>
							<h4 className="font-bold mb-2">Events</h4>
							<p className="text-sm text-gray-400">
								Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
								eiusmod tempor incididunt ut labore.
							</p>
						</div>

						<div className="bg-[#111111] rounded-lg p-4">
							<div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center mb-4">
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
									<path d="M15 10v5" />
									<path d="M9 10v5" />
									<path d="M4 6h16" />
									<path d="M18 6v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6" />
									<path d="M9 3h6" />
								</svg>
							</div>
							<h4 className="font-bold mb-2">Webinar</h4>
							<p className="text-sm text-gray-400">
								Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
								eiusmod tempor incididunt ut labore.
							</p>
						</div>

						<div className="bg-[#111111] rounded-lg p-4">
							<div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center mb-4">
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
									<path d="M2 3h20" />
									<path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
									<path d="m7 21 5-5 5 5" />
								</svg>
							</div>
							<h4 className="font-bold mb-2">Pitch Days</h4>
							<p className="text-sm text-gray-400">
								Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
								eiusmod tempor incididunt ut labore.
							</p>
						</div>

						<div className="bg-[#111111] rounded-lg p-4">
							<div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center mb-4">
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
									<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
									<circle cx="9" cy="7" r="4" />
									<path d="M23 21v-2a4 4 0 0 0-3-3.87" />
									<path d="M16 3.13a4 4 0 0 1 0 7.75" />
								</svg>
							</div>
							<h4 className="font-bold mb-2">Networking Events</h4>
							<p className="text-sm text-gray-400">
								Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
								eiusmod tempor incididunt ut labore.
							</p>
						</div>
					</div>

					<div className="flex justify-center mt-12">
						<Button onClick={handleAction} className="orange-button">
							Get Started Now
						</Button>
					</div>
				</motion.div>


			</div>
		</section>
	);
}
