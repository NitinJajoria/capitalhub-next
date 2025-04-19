"use client";

import { HomeSection } from "@/components/Home/HomeSection";
import { CapitalHubSection } from "@/components/Home/CapitalHubSection";
import { InvestorSearchSection } from "@/components/Home/InvestorSearchSection";
import { FundraisingStepsSection } from "@/components/Home/FundraisingStepsSection";
import { FundraisingSuiteSection } from "@/components/Home/FundraisingSuiteSection";
import { StartupSection } from "@/components/Home/StartupSection";
import { WhyChooseUsSection } from "@/components/Home/WhyChooseUsSection";
import { TestimonialSection } from "@/components/Home/TestimonialSection";
import { FaqSection } from "@/components/Home/FaqSection";
import "./style.scss";

export default function Home() {
	return (
		<main className="min-h-screen mt-10">
			<HomeSection />
			<CapitalHubSection />
			<InvestorSearchSection />
			<FundraisingStepsSection />
			<FundraisingSuiteSection />
			<StartupSection />
			<WhyChooseUsSection />
			<div className="TestimonialFaqBg">
				<TestimonialSection />
				<FaqSection />
			</div>
		</main>
	);
}
