"use client";

import { useEffect } from "react";
import { HeroSection } from "@/components/Investor/heroSection";
import { WhyChooseSection } from "@/components/Investor/WhyChooseSection";
import { InvestNowSection } from "@/components/Investor/InvestNowSection";
import { InvestmentJourney } from "@/components/Investor/InvestmentJourney";
import { InvestorNetwork } from "@/components/Investor/InvestorNetwork";
import { TestimonialSection } from "@/components/Home/TestimonialSection";
import { FaqSection } from "@/components/Investor/FaqSection";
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
