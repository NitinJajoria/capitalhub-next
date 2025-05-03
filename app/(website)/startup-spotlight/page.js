"use client";

import HeroSection from "@/components/WebsiteComponents/StartupSpotlight/HeroSection";
import StartupSection from "@/components/WebsiteComponents/StartupSpotlight/StartupSection";
import BenefitsSection from "@/components/WebsiteComponents/StartupSpotlight/BenefitsSection";
import FeaturesSection from "@/components/WebsiteComponents/StartupSpotlight/FeaturesSection";
import TestimonialsSection from "@/components/WebsiteComponents/StartupSpotlight/TestimonialsSection";

export default function StartupSpotlightPage() {
	return (
		<main>
			<HeroSection />
			<StartupSection />
			<BenefitsSection />
			<div className="TestimonialFaqBg">
				<FeaturesSection />
				<TestimonialsSection />
			</div>
		</main>
	);
}
