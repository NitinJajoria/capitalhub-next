"use client";

import { motion } from "framer-motion";
import { Users, Zap, BarChart } from "lucide-react";
import CustomButton from "@/components/Shared/CustomButton";

export default function BenefitsSection() {
	const benefits = [
		{
			title: "REAL FEEDBACK FROM REAL USERS & FOUNDERS",
			icon: <Users className="h-6 w-6" />,
			color: "from-green-900/50 to-green-900/20",
		},
		{
			title: "DIRECT EXPOSURE TO VCS, ANGELS & MENTORS",
			icon: <Zap className="h-6 w-6" />,
			color: "from-orange-900/50 to-orange-900/20",
		},
		{
			title: "MONTHLY LEADERBOARDS & FEATURED STARTUPS",
			icon: <BarChart className="h-6 w-6" />,
			color: "from-yellow-900/50 to-yellow-900/20",
		},
	];

	const steps = [
		{
			number: 1,
			title: "Register Your Startup",
			description:
				"Fill out our easy 5-8 min form, upload your deck, and verify your startup credentials. Our team is here to help you with the KYC process.",
			color: "text-orange-500",
		},
		{
			number: 2,
			title: "Get Verified",
			description: "Our team checks your credentials:",
			details: [
				"Pitch Deck - Clear, insightful & founder-driven",
				"KYC - Aadhar + PAN of the founder",
				"Compliance Docs - CIN, ROA, MOA",
				"Founders' Call - 20-30 min intro call via Calendly",
			],
			color: "text-orange-500",
		},
		{
			number: 3,
			title: "Go Live & Get Reviewed",
			description:
				"Your profile goes live. You can expect reviews and feedback from investors & early adopters, VCs, angels, and advisors.",
			color: "text-orange-500",
		},
		{
			number: 4,
			title: "Battle Within Your League",
			description: "Get ranked within your stage: Idea, Early, or Growth.",
			color: "text-orange-500",
		},
		{
			number: 5,
			title: "Rise to the Top",
			description: "Top performers receive:",
			details: [
				"1. Homepage Spotlight",
				"2. Investor Attention",
				"3. Early User Access",
				"4. Mentor Intros",
				"5. Funding of up to ₹1 Crore",
			],
			color: "text-orange-500",
		},
	];

	return (
		<section className="pb-20 relative max-w-[90%] mx-auto">
			<div className="px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-3xl font-bold text-center mb-12"
				>
					Why You Should Join
				</motion.h2>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
					{benefits.map((benefit, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
							whileHover={{ y: -5 }}
							className={`p-6 rounded-lg bg-gradient-to-br ${benefit.color} border border-gray-800`}
						>
							<div className="flex justify-center mb-4">
								<div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
									{benefit.icon}
								</div>
							</div>
							<h3 className="text-center text-sm font-medium">
								{benefit.title}
							</h3>
						</motion.div>
					))}
				</div>

				<div className="flex justify-center gap-4 mb-16">
					<CustomButton label="Get Started" width="w-fit" />
					<CustomButton
						label="Know More"
						width="w-fit"
						background="bg-gray-900/30"
					/>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="border-3 border-orange-600 rounded-xl p-8"
				>
					<h2 className="text-2xl font-bold text-center mb-12">
						How It Works (Battle Breakdown)
					</h2>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
						{steps.slice(0, 2).map((step, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								className="relative"
							>
								<div className="flex items-start gap-4">
									<div
										className={`${step.color} font-bold text-xl min-w-[24px] border border-orange-500/30 rounded-full h-8 w-8 flex items-center justify-center`}
									>
										{step.number}
									</div>
									<div>
										<h3 className={`${step.color} font-bold text-lg mb-2`}>
											Step {step.number}: {step.title}
										</h3>
										<p className="text-gray-400 text-sm mb-4">
											{step.description}
										</p>
										{step.details && (
											<ul className="space-y-2">
												{step.details.map((detail, i) => (
													<li key={i} className="text-sm text-gray-300">
														{detail}
													</li>
												))}
											</ul>
										)}
									</div>
								</div>
							</motion.div>
						))}
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
						{steps.slice(2, 4).map((step, index) => (
							<motion.div
								key={index + 2}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: (index + 2) * 0.1 }}
								viewport={{ once: true }}
								className="relative"
							>
								<div className="flex items-start gap-4">
									<div
										className={`${step.color} font-bold text-xl min-w-[24px] border border-orange-500/30 rounded-full h-8 w-8 flex items-center justify-center`}
									>
										{step.number}
									</div>
									<div>
										<h3 className={`${step.color} font-bold text-lg mb-2`}>
											Step {step.number}: {step.title}
										</h3>
										<p className="text-gray-400 text-sm mb-4">
											{step.description}
										</p>
										{step.details && (
											<ul className="space-y-2">
												{step.details.map((detail, i) => (
													<li key={i} className="text-sm text-gray-300">
														{detail}
													</li>
												))}
											</ul>
										)}
									</div>
								</div>
							</motion.div>
						))}
					</div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.5 }}
						viewport={{ once: true }}
						className="mt-12"
					>
						<div className="flex items-start gap-4">
							<div
								className={`${steps[4].color} font-bold text-xl min-w-[24px] border border-orange-500/30 rounded-full h-8 w-8 flex items-center justify-center`}
							>
								{steps[4].number}
							</div>
							<div>
								<h3 className={`${steps[4].color} font-bold text-lg mb-2`}>
									Step {steps[4].number}: {steps[4].title}
								</h3>
								<p className="text-gray-400 text-sm mb-4">
									{steps[4].description}
								</p>
								{steps[4].details && (
									<ul className="space-y-2">
										{steps[4].details.map((detail, i) => (
											<li key={i} className="text-sm text-gray-300">
												{detail}
											</li>
										))}
									</ul>
								)}
							</div>
						</div>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
