"use client";

import { useEffect } from "react";
import HeroSection from "@/components/WebsiteComponents/Startup/HeroSection";
import ThreeStepsSection from "@/components/WebsiteComponents/Startup/ThreeStepsSection";
import WhyChooseUsSection from "@/components/WebsiteComponents/Startup/WhyChooseUsSection";
import StepsDetailSection from "@/components/WebsiteComponents/Startup/StepsDetailSection";
import PricingSection from "@/components/WebsiteComponents/Startup/PricingSection";

export default function Startup() {
	useEffect(() => {
		document.title = "Startup | The Capital Hub";
	}, []);

	return (
		<main className="">
			<HeroSection />
			<ThreeStepsSection />
			<div className="TestimonialFaqBg">
				<WhyChooseUsSection />
				<StepsDetailSection />
			</div>
			<PricingSection />
		</main>
	);
}
