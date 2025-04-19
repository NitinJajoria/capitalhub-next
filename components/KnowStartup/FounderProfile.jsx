"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Founder from "@/public/Images/know-startup/pramod-sir-pic.png";

export default function FounderProfile({ handleAction }) {
	return (
		<section className="py-16 px-4 relative overflow-hidden">
			{/* Glow effects */}
			<div className="absolute top-0 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
			<div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>

			<div className="max-w-6xl mx-auto relative z-10">
				<motion.h1
					className="text-3xl md:text-4xl font-bold mb-12 text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					Meet the Visionary Behind Capital HUB
				</motion.h1>

				<motion.div
					className="flex flex-col md:flex-row gap-8 items-center mb-10"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2 }}
				>
					<div className="w-full md:w-1/3">
						<Image
							src={Founder.src}
							alt="Pramod Badiger"
							width={300}
							height={300}
							className="w-full h-full object-cover rounded-2xl"
						/>
					</div>

					<div className="w-full md:w-2/3">
						<h2 className="text-2xl md:text-3xl font-bold mb-4">
							Pramod Badiger
						</h2>
						<div className="mb-4">
							<span className="text-xl font-semibold text-transparent bg-gradient-to-r from-orange-600 vai-orange-600/30 to-white bg-clip-text">
								The Force Behind Capital HUB
							</span>
						</div>
						<p className="text-gray-300 text-lg mb-6">
							Pramod Badiger, Founder and CEO of Capital HUB, is a seasoned
							startup mentor with over a decade of experience empowering
							founders to scale and succeed. Driven by a clear mission to build
							India&apos;s largest platform for startups and investors, Pramod
							combines strategic thinking with innovation to help entrepreneurs
							navigate their growth journey.
						</p>
					</div>
				</motion.div>

				<motion.div
					className="mb-10"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
					<h3 className="text-2xl font-bold mb-4">
						An Experienced Mentor, a Strategic Innovator
					</h3>
					<p className="text-gray-300 text-lg">
						Passionate about empowering founders, Pramod has mentored countless
						startups, offering valuable insights and personalized guidance
						during critical growth stages. He helps entrepreneurs succeed on
						their own terms while providing strategic support.
					</p>
				</motion.div>

				<motion.div
					className="mb-10"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.5 }}
				>
					<h3 className="text-2xl font-bold mb-4">
						Your Trusted Partner in Growth
					</h3>
					<p className="text-gray-300 text-lg">
						Known as the &quot;silent cheerleader,&quot; Pramod connects
						startups with investors and fosters a thriving ecosystem that drives
						innovation, growth, and long-term success.
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.6 }}
				>
					<div className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-8 text-center">
						<p className="text-xl text-gray-300 mb-4">
							Scale Your Startup with Capital HUB & Hustlers Club
						</p>
						<h4 className="text-3xl font-bold mb-6 text-orange-500">
							All for Just INR 1,999!
						</h4>
						<p className="text-gray-300 text-lg mb-4">
							Unlock unlimited access to resources, investors, mentorship, and
							tools today. Limited-time offer!
						</p>
						<p className="text-gray-300 text-lg mb-8">
							Seize the opportunity to unlock everything you need to elevate
							your startup, all at an unbeatable price
						</p>

						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 1.1, duration: 0.8 }}
						>
							<motion.button
								className="bg-black/60 hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								Claim Your Access Now
							</motion.button>
						</motion.div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
