"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/WebsiteComponents/KnowStartup/Hero";
import ProcessSteps from "@/components/WebsiteComponents/KnowStartup/ProcessSteps";
import CapitalHubBenefits from "@/components/WebsiteComponents/KnowStartup/CapitalHubBenefits";
import EmpowerStartup from "@/components/WebsiteComponents/KnowStartup/EmpowerStartup";
import WhyUseCapitalHub from "@/components/WebsiteComponents/KnowStartup/WhyUseCapitalHub";
import FounderProfile from "@/components/WebsiteComponents/KnowStartup/FounderProfile";
import Testimonials from "@/components/WebsiteComponents/KnowStartup/Testimonials";
import "./style.scss";

export default function KnowStartup() {
	useEffect(() => {
		document.title = "Know Startup | The Capital Hub";
	}, []);

	return (
		<motion.div
			className="sales-landing-page-container"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Hero />
			<ProcessSteps />
			<EmpowerStartup />
			<WhyUseCapitalHub />
			<CapitalHubBenefits />
			<FounderProfile />
			<Testimonials />
		</motion.div>
	);
}
