"use client";

import { useEffect } from "react";
import { HeroSection } from "@/components/WebsiteComponents/Investor/heroSection";
import { WhyChooseSection } from "@/components/WebsiteComponents/Investor/WhyChooseSection";
import { InvestNowSection } from "@/components/WebsiteComponents/Investor/InvestNowSection";
import { InvestmentJourney } from "@/components/WebsiteComponents/Investor/InvestmentJourney";
import { InvestorNetwork } from "@/components/WebsiteComponents/Investor/InvestorNetwork";
import { TestimonialSection } from "@/components/WebsiteComponents/Home/TestimonialSection";
import { FaqSection } from "@/components/WebsiteComponents/Investor/FaqSection";
import "./style.scss";

export default function Investor() {
	useEffect(() => {
		document.title = "Investor | The Capital Hub";
	}, []);

	return (
		<main className="min-h-screen">
			<HeroSection />
			<WhyChooseSection />
			<InvestNowSection />
			<InvestmentJourney />
			<InvestorNetwork />
			<div className="TestimonialFaqBg">
				<TestimonialSection highlightColor="green" />
				<FaqSection />
			</div>
		</main>
	);
}
