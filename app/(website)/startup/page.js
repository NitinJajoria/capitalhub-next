"use client";

import { useEffect } from "react";
import HeroSection from "@/components/Startup/HeroSection";
import ThreeStepsSection from "@/components/Startup/ThreeStepsSection";
import WhyChooseUsSection from "@/components/Startup/WhyChooseUsSection";
import StepsDetailSection from "@/components/Startup/StepsDetailSection";
import PricingSection from "@/components/Startup/PricingSection";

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
