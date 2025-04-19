"use client";
import { motion } from "framer-motion";
import Hero from "@/components/KnowStartup/Hero";
import ImageCarousel from "@/components/KnowStartup/ImageCarousel";
import ProcessSteps from "@/components/KnowStartup/ProcessSteps";
import CapitalHubBenefits from "@/components/KnowStartup/CapitalHubBenefits";
import EmpowerStartup from "@/components/KnowStartup/EmpowerStartup";
import WhyUseCapitalHub from "@/components/KnowStartup/WhyUseCapitalHub";
import FounderProfile from "@/components/KnowStartup/FounderProfile";
import Testimonials from "@/components/KnowStartup/Testimonials";
import "./style.scss";

export default function SalesLandingPage() {
	const handleAction = () => {
		// This will be implemented later with authentication
		console.log("Action triggered");
	};

	return (
		<motion.div
			className="sales-landing-page-container"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Hero handleAction={handleAction} />
			{/* <ImageCarousel /> */}
			<ProcessSteps handleAction={handleAction} />
			<EmpowerStartup handleAction={handleAction} />
			{/* Why Join CapitalHub */}
			<WhyUseCapitalHub />
			<CapitalHubBenefits handleAction={handleAction} />
			<FounderProfile handleAction={handleAction} />
			<Testimonials />
		</motion.div>
	);
}
