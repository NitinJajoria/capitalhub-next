"use client";

import { motion } from "framer-motion";
import StepCard from "@/components/KnowStartup/SubComponents/StepCard";
import FinallySection from "@/components/KnowStartup/SubComponents/FinallySection";
import FinallyImg from "@/public/Images/know-startup/finally-img.png";
import Step1Img from "@/public/Images/know-startup/step1profileCreated.png";
import Step2Img from "@/public/Images/know-startup/step2Resources.png";
import Step3Img from "@/public/Images/know-startup/step3DocWithOnelink.png";
import Step4Img from "@/public/Images/know-startup/step4ProfileCreated.png";
import Step5Img from "@/public/Images/know-startup/step5FounderCard.png";
import Step6Img from "@/public/Images/know-startup/step6StartupCard.png";

export default function ProcessSteps({ handleAction }) {
	const container = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: {
				staggerChildren: 0.3,
				delayChildren: 0.2,
			},
		},
	};

	// Data for the steps section
	const stepsData = [
		{
			stepNumber: 1,
			title: "CREATE A PROFILE",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud",
			image: Step1Img.src,
			imageAlt: "Profile Created",
			imagePosition: "right",
		},
		{
			stepNumber: 2,
			title: "ACCESS RESOURCES",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incAccessing the right business resources is critical for growth and success in today's competitive market.",
			image: Step2Img.src,
			imageAlt: "Resources",
			imagePosition: "full",
		},
		{
			stepNumber: 3,
			title: "BUILD DOCUMENTS WITH ONE LINK",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incAccessing",
			image: Step3Img.src,
			imageAlt: "One Link Document",
			imagePosition: "top",
		},
		{
			stepNumber: 4,
			title: "EXPLORE 1000+ INVESTORS AND 500+ VC'S",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Access resources that help you grow efficiently.",
			image: Step4Img.src,
			imageAlt: "Investor Profile",
			imagePosition: "top",
		},
		{
			stepNumber: 5,
			title: "REACH OUT TO MENTORS & INVESTORS",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incAccessing the...",
			image: Step5Img.src,
			imageAlt: "Mentors",
			imagePosition: "full",
			// actionButton: {
			// 	text: "Explore Mentors",
			// 	variant: "secondary",
			// 	className: "bg-[#111111]",
			// },
		},
		{
			stepNumber: 6,
			title: "RAISE INVESTMENTS EFFICIENTLY",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incAccessing",
			image: Step6Img.src,
			imageAlt: "Investments",
			imagePosition: "full",
			// actionButton: {
			// 	text: "Get Started Now",
			// 	className: "orange-button",
			// 	onClick: handleAction,
			// },
		},
	];

	// Data for the finally section
	const finallyData = {
		title: "Finally",
		description:
			"Join Hustler's club to connect with like minded startups, angel investors and VC's in an invite only community powered by Capital HUB.",
		image: FinallyImg.src,
		features: [
			{
				title: "Events",
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
				icon: (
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
				),
			},
			{
				title: "Webinar",
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
				icon: (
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
				),
			},
			{
				title: "Pitch Days",
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
				icon: (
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
				),
			},
			{
				title: "Networking Events",
				description:
					"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
				icon: (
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
				),
			},
		],
		actionButton: {
			text: "Get Started Now",
			className: "orange-button",
			onClick: handleAction,
		},
	};

	return (
		<section className="py-12 px-4">
			<div className="max-w-6xl mx-auto">
				{/* Heading */}
				<motion.h1
					className="text-4xl md:text-5xl font-bold mb-16 text-center"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
				>
					<span className="text-transparent bg-gradient-to-r from-white to-[#636161] bg-clip-text">Follow the Steps</span>
				</motion.h1>

				{/* Steps Section */}
				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 gap-8"
					variants={container}
					initial="hidden"
					whileInView="show"
					viewport={{ once: true }}
				>
					{/* Step 1 - Full width */}
					<StepCard
						className="md:col-span-2"
						stepNumber={stepsData[0].stepNumber}
						title={stepsData[0].title}
						description={stepsData[0].description}
						image={stepsData[0].image}
						imageAlt={stepsData[0].imageAlt}
						imagePosition={stepsData[0].imagePosition}
						actionButton={stepsData[0].actionButton}
					/>

					{/* Step 2 - Left column */}
					<StepCard
						stepNumber={stepsData[1].stepNumber}
						title={stepsData[1].title}
						description={stepsData[1].description}
						image={stepsData[1].image}
						imageAlt={stepsData[1].imageAlt}
						imagePosition="full"
						actionButton={stepsData[1].actionButton}
					/>

					{/* Step 3 - Right column */}
					<StepCard
						stepNumber={stepsData[2].stepNumber}
						title={stepsData[2].title}
						description={stepsData[2].description}
						image={stepsData[2].image}
						imageAlt={stepsData[2].imageAlt}
						imagePosition="top"
						actionButton={stepsData[2].actionButton}
					/>

					{/* Step 4 - Full width */}
					<StepCard
						className="md:col-span-2"
						stepNumber={stepsData[3].stepNumber}
						title={stepsData[3].title}
						description={stepsData[3].description}
						image={stepsData[3].image}
						imageAlt={stepsData[3].imageAlt}
						imagePosition="top"
						actionButton={stepsData[3].actionButton}
					/>

					{/* Step 5 - Left column */}
					<StepCard
						stepNumber={stepsData[4].stepNumber}
						title={stepsData[4].title}
						description={stepsData[4].description}
						image={stepsData[4].image}
						imageAlt={stepsData[4].imageAlt}
						imagePosition="full"
						actionButton={stepsData[4].actionButton}
					/>

					{/* Step 6 - Right column */}
					<StepCard
						stepNumber={stepsData[5].stepNumber}
						title={stepsData[5].title}
						description={stepsData[5].description}
						image={stepsData[5].image}
						imageAlt={stepsData[5].imageAlt}
						imagePosition="full"
						actionButton={stepsData[5].actionButton}
					/>
				</motion.div>

				{/* Finally Section */}
				<FinallySection
					title={finallyData.title}
					description={finallyData.description}
					image={finallyData.image}
					features={finallyData.features}
					actionButton={finallyData.actionButton}
				/>
			</div>
		</section>
	);
}
