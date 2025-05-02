"use client";

import { useEffect } from "react";
import { HomeSection } from "@/components/WebsiteComponents/Home/HomeSection";
import { CapitalHubSection } from "@/components/WebsiteComponents/Home/CapitalHubSection";
import { InvestorSearchSection } from "@/components/WebsiteComponents/Home/InvestorSearchSection";
import { FundraisingStepsSection } from "@/components/WebsiteComponents/Home/FundraisingStepsSection";
import { FundraisingSuiteSection } from "@/components/WebsiteComponents/Home/FundraisingSuiteSection";
import { StartupSection } from "@/components/WebsiteComponents/Home/StartupSection";
import { WhyChooseUsSection } from "@/components/WebsiteComponents/Home/WhyChooseUsSection";
import { TestimonialSection } from "@/components/WebsiteComponents/Home/TestimonialSection";
import { FaqSection } from "@/components/WebsiteComponents/Home/FaqSection";
import "./style.scss";

export default function Home() {
	useEffect(() => {
		document.title = "Home | The Capital Hub";
	}, []);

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
				<TestimonialSection highlightColor="orange" />
				<FaqSection />
			</div>
		</main>
	);
}
