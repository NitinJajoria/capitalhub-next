"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import AmplifyImg from "@/public/Images/know-startup/amplifyStartup.png";
import ConnectStartup from "@/public/Images/know-startup/connectStartup.png";
import Onelink from "@/public/Images/know-startup/onelink.png";

export default function CapitalHubBenefits() {
	return (
		<section className="py-16 px-4 bg-black relative overflow-hidden">
			{/* Background elements */}
			<div className="absolute top-20 left-20 w-4 h-4 rounded-full bg-orange-500/50 blur-sm"></div>
			<div className="absolute top-40 right-40 w-2 h-2 rounded-full bg-orange-500/30"></div>
			<div className="absolute bottom-20 left-1/3 w-4 h-4 rounded-full bg-orange-500/50 blur-sm"></div>
			<div className="absolute top-1/2 right-1/4 w-6 h-6 rounded-full bg-orange-500/20 blur-lg"></div>
			<div className="absolute bottom-40 right-20 w-6 h-6 rounded-full bg-orange-500/20 blur-lg"></div>

			<div className="max-w-6xl mx-auto relative z-10">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					<h1 className="text-3xl md:text-4xl font-bold">
						Why Use{" "}
						<span className="text-transparent bg-gradient-to-r from-orange-600 vai-orange-600/30 to-white bg-clip-text">
							Capital HUB&apos;s
						</span>{" "}
						Platform ?
					</h1>
				</motion.div>

				<div className="space-y-16">
					{/* One Link */}
					<motion.div
						className="flex flex-col md:flex-row items-center gap-8"
						initial={{ opacity: 0, x: -50 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8 }}
					>
						<div className="w-full md:w-1/2">
							<Image
								src={Onelink.src}
								alt="One Link"
								width={400}
								height={300}
								className="w-full h-auto"
							/>
						</div>
						<div className="w-full md:w-1/2">
							<h2 className="text-3xl font-bold mb-4">
								<span className="text-orange-500">One</span> Link
							</h2>
							<p className="text-gray-300 text-lg">
								Streamline your startup&apos;s communication by sharing key
								documents, pitch decks, and updates through a single,
								easy-to-share link.
							</p>
						</div>
					</motion.div>

					{/* Connect with the Right Investors */}
					<motion.div
						className="flex flex-col md:flex-row-reverse items-center gap-8"
						initial={{ opacity: 0, x: 50 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8 }}
					>
						<div className="w-full md:w-1/2">
							<Image
								src={ConnectStartup.src}
								alt="Connect with Investors"
								width={400}
								height={300}
								className="w-full h-auto"
							/>
						</div>
						<div className="w-full md:w-1/2">
							<h2 className="text-3xl font-bold mb-4">
								Connect with the{" "}
								<span className="text-orange-500">Right Investors</span>
							</h2>
							<p className="text-gray-300 text-lg">
								Tap into a curated network of 500+ VCs and 1000+ angel
								investors, streamlining the process of connecting with the right
								backers for your growth.
							</p>
						</div>
					</motion.div>

					{/* Amplify Your Startup's Presence */}
					<motion.div
						className="flex flex-col md:flex-row items-center gap-8"
						initial={{ opacity: 0, x: -50 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8 }}
					>
						<div className="w-full md:w-1/2">
							<Image
								src={AmplifyImg.src}
								alt="Amplify Startup"
								width={400}
								height={300}
								className="w-full h-auto"
							/>
						</div>
						<div className="w-full md:w-1/2">
							<h2 className="text-3xl font-bold mb-4">
								Amplify Your{" "}
								<span className="text-orange-500">Startup&apos;s Presence</span>
							</h2>
							<p className="text-gray-300 text-lg">
								Gain exposure in a dynamic ecosystem, boosting your brand
								credibility and attracting investors and partners who can
								accelerate your growth.
							</p>
						</div>
					</motion.div>
				</div>

				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2 }}
				>
					<div className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all">
						<h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-orange-600 from-20% to-white bg-clip-text">
							Unlock Funding Opportunities
						</h3>
						<p className="text-gray-300">
							Gain access to pitch events and expert guidance, helping you
							connect with investors and secure the funding you need to scale.
						</p>
					</div>

					<div className="bg-[#0D0D0D] border border-[#333333] rounded-xl p-6 hover:border-orange-500/50 transition-all">
						<h3 className="text-2xl font-bold mb-4 text-transparent bg-gradient-to-r from-orange-600 to-white bg-clip-text">
							All-in-One Platform
						</h3>
						<p className="text-gray-300">
							Simplify your startup&apos;s journey with an integrated platform
							that centralizes investor relations, document sharing, and
							communication in one place.
						</p>
					</div>
				</motion.div>

				<motion.div
					className="flex justify-center mt-16"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
					<motion.button
						className="bg-gray-900/60 hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						Scale with Capital HUB Today
					</motion.button>
				</motion.div>
			</div>
		</section>
	);
}
