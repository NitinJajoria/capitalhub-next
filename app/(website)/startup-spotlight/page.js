"use client";

import HeroSection from "@/components/StartupSpotlight/HeroSection";
import StartupSection from "@/components/StartupSpotlight/StartupSection";
import BenefitsSection from "@/components/StartupSpotlight/BenefitsSection";
import FeaturesSection from "@/components/StartupSpotlight/FeaturesSection";
import TestimonialsSection from "@/components/StartupSpotlight/TestimonialsSection";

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
