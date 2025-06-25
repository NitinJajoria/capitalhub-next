"use client";

import React from "react";
import HeroSection from "@/components/WebsiteComponents/startup-interest/HeroSection.jsx";
import SimpleStep from "@/components/WebsiteComponents/startup-interest/SimpleStep.jsx";
import AboutOneLink from "@/components/WebsiteComponents/startup-interest/AboutOneLink.jsx";
import OneLinkFeature from "@/components/WebsiteComponents/startup-interest/OneLinkFeature.jsx";
import OnboardingForm from "@/components/WebsiteComponents/startup-interest/OnboardingForm.jsx";

const page = () => {
	return (
		<div>
			<HeroSection />
			<SimpleStep />
			<AboutOneLink />
			<OneLinkFeature />
			<OnboardingForm />
		</div>
	);
};

export default page;
