"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { contactInfo, socialLinks } from "@/constants/ContactUs";
import { MapPin } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactUs() {
	useEffect(() => {
		document.title = "Contact Us | The Capital Hub";
	}, []);

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				delayChildren: 0.3,
			},
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 100 },
		},
	};

	return (
		<>
			<div className="min-h-fit flex flex-col pt-10">
				<main className="grow">
					<motion.div
						className="container mx-auto py-12 px-6 md:px-12"
						initial="hidden"
						animate="visible"
						variants={containerVariants}
					>
						<motion.div className="text-center mb-12" variants={itemVariants}>
							<h1 className="text-4xl font-bold mb-4">Contact Us</h1>
							<p className="text-[color:var(--primary-accent-foreground)]">
								Our experts will be happy to assist you with your queries
							</p>
						</motion.div>

						<div className="bg-[#111125] rounded-xl overflow-hidden shadow-xl">
							<div className="grid grid-cols-1 md:grid-cols-3">
								{/* Contact Information */}
								<motion.div
									className="bg-[#0d0d20] p-8 text-white"
									variants={itemVariants}
								>
									<h2 className="text-2xl font-semibold mb-4">
										Contact Information
									</h2>
									<p className="text-gray-400 mb-8">
										Say something to start a live chat!
									</p>

									<div className="space-y-6">
										{contactInfo.map((item, index) => (
											<motion.a
												key={index}
												href={item.href}
												className="flex items-start gap-4 text-gray-300 hover:text-white transition-colors"
												whileHover={{ x: 5 }}
												target={
													item.icon.type === MapPin ? "_blank" : undefined
												}
												rel={
													item.icon.type === MapPin
														? "noopener noreferrer"
														: undefined
												}
											>
												<span className="mt-1 text-orange-500">
													{item.icon}
												</span>
												<span>{item.text}</span>
											</motion.a>
										))}
									</div>

									<div className="flex gap-4 mt-12">
										{/* Social media icons */}
										{socialLinks.map((item, index) => (
											<motion.a
												key={index}
												href={item.href}
												target="_blank"
												rel="noopener noreferrer"
												className="text-white hover:text-orange-500 transition-colors"
												whileHover={{ y: -5 }}
											>
												{item.icon}
											</motion.a>
										))}
									</div>

									{/* Decorative circle */}
									<div className="relative mt-12">
										<div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-32 rounded-full border border-gray-700 opacity-50"></div>
									</div>
								</motion.div>

								{/* Contact Form */}
								<motion.div className="col-span-2 p-8" variants={itemVariants}>
									<ContactForm />

									{/* Decorative paper plane */}
									<motion.div
										className="hidden md:block absolute bottom-12 right-12"
										animate={{
											y: [0, -15, 0],
											rotate: [0, 5, 0],
										}}
										transition={{
											repeat: Number.POSITIVE_INFINITY,
											duration: 3,
											ease: "easeInOut",
										}}
									>
										<svg
											width="80"
											height="80"
											viewBox="0 0 80 80"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M70 10L36 44"
												stroke="#FF5722"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
											<path
												d="M70 10L48 70L36 44L10 32L70 10Z"
												stroke="#FF5722"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									</motion.div>
								</motion.div>
							</div>
						</div>
					</motion.div>
				</main>
			</div>
		</>
	);
}
