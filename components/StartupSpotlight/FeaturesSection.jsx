"use client";

import { motion } from "framer-motion";
import { FileText, BarChart2, Calendar, User } from "lucide-react";
import Image from "next/image";
import CustomButton from "@/components/Shared/CustomButton";
import FeatureBg from "@/public/Images/Startup-Spotlight/FeatureBg.png";

export default function FeaturesSection() {
	const features = [
		{
			number: 1,
			title: "Public Profile Page",
			description: "Pitch, team, deck, traction",
			icon: <FileText className="h-6 w-6" />,
		},
		{
			number: 2,
			title: "Startup Analytics",
			description: "See your views, votes & engagement",
			icon: <BarChart2 className="h-6 w-6" />,
		},
		{
			number: 3,
			title: "Calendly/Zoom Integration",
			description: "Schedule your Founders' Call seamlessly",
			icon: <Calendar className="h-6 w-6" />,
		},
		{
			number: 4,
			title: "Founder Login Pane",
			description: "Edit, resubmit, or check status",
			icon: <User className="h-6 w-6" />,
		},
	];

	const eligibilityData = [
		{
			stage: "Idea",
			have: "Concept, deck or wireframes",
			need: "1-Pager or Pitch Deck + Founder ID",
		},
		{
			stage: "Early",
			have: "MVP (beta users, early traction)",
			need: "MVP Link + Deck + Registration Proof",
		},
		{
			stage: "Growth",
			have: "Live product, scaling size, revenue",
			need: "POC Docs + Metrics + Product Demo",
		},
	];

	return (
		<section className="relative">
			<div className="px-4">
				<div className="flex flex-col items-center justify-center gap-8 mb-16">
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}
						className="md:w-1/3"
					>
						<Image
							src={FeatureBg.src}
							alt="Startup founder with questions"
							width={300}
							height={300}
							className="mx-auto w-full h-auto object-cover"
						/>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}
						className="md:w-2/3"
					>
						<h2 className="text-3xl lg:text-6xl font-bold mb-8 text-center">
							What's{" "}
							<span className="text-transparent bg-clip-text bg-gradient-to-b from-orange-600 via-orange-400 to-white">
								Inside
							</span>
						</h2>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							{features.map((feature, index) => (
								<motion.div
									key={index}
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.5, delay: index * 0.1 }}
									viewport={{ once: true }}
									whileHover={{ y: -5 }}
									className={`bg-[#7676761A] p-6 rounded-lg flex items-start gap-4 border border-transparent hover:border hover:border-[#FFFFFF1A] transition-all duration-500 ease-in-out ${
										index === 2 || index === 3 ? "translate-x-14" : ""
									}`}
								>
									<div className="flex-shrink-0flex items-center justify-center text-transparent bg-clip-text bg-gradient-to-b from-orange-600 via-orange-400 to-gray-400 font-bold text-5xl">
										{feature.number}
									</div>
									<div>
										<h3 className="font-bold mb-1">{feature.title}</h3>
										<p className="text-gray-400 text-sm">
											{feature.description}
										</p>
									</div>
								</motion.div>
							))}
						</div>

						<div className="flex justify-center gap-4 mt-8">
							<CustomButton label="Register Now" width="w-fit" />
							<CustomButton label="View All" width="w-fit" />
						</div>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="mb-10 max-w-4xl mx-auto"
				>
					<h2 className="text-3xl font-bold mb-8 text-center">
						Who Can{" "}
						<span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-300">
							Apply?
						</span>
					</h2>

					<div className="overflow-x-auto">
						<table className="w-full border border-[#FFFFFF1A] rounded-xl border-separate bg-linear-to-r from-[#33302E] to-[#000000]">
							<thead>
								<tr>
									<th className="text-left p-4 border-b border-[#FFFFFF1A]">
										Stage
									</th>
									<th className="text-left p-4 border-b border-[#FFFFFF1A]">
										You Have
									</th>
									<th className="text-left p-4 border-b border-[#FFFFFF1A]">
										What You Need
									</th>
								</tr>
							</thead>
							<tbody>
								{eligibilityData.map((row, index) => (
									<motion.tr
										key={index}
										initial={{ opacity: 0, y: 10 }}
										whileInView={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: index * 0.1 }}
										viewport={{ once: true }}
										className="hover:bg-gray-900/30"
									>
										<td
											className={`p-4 border-b border-[#FFFFFF1A] ${
												index === 2 && "border-b-0"
											}`}
										>
											{row.stage}
										</td>
										<td
											className={`p-4 border-b border-[#FFFFFF1A] text-gray-400 ${
												index === 2 && "border-b-0"
											}`}
										>
											{row.have}
										</td>
										<td
											className={`p-4 border-b border-[#FFFFFF1A] text-gray-400 ${
												index === 2 && "border-b-0"
											}`}
										>
											{row.need}
										</td>
									</motion.tr>
								))}
							</tbody>
						</table>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
