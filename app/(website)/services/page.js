"use client";

import React, { useEffect } from "react";
import HeroSection from "@/components/HomeComponents/HeroSection/HeroSection";
import WhyChooseUs from "@/components/HomeComponents/WhyChooseUs/WhyChooseUs";
import WhyUseCapitalHub from "@/components/HomeComponents/WhyUseCapitalHub/WhyUseCapitalHub";
import ClientManagement from "@/components/HomeComponents/ClientManagement/ClientManagement";
import AboutUs from "@/components/HomeComponents/About/About";

const Home = () => {
	useEffect(() => {
		document.title = "Home | The Capital Hub";
	}, []);

	return (
		<div className="w-full h-full overflow-y-auto overflow-x-hidden  pt-10">
			<HeroSection />
			<WhyChooseUs />
			<WhyUseCapitalHub />
			<ClientManagement />
			<AboutUs />
		</div>
	);
};

export default Home;
