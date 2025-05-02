"use client";

// import React, { useEffect } from "react";
// import HeroSection from "@/components/UnusedComponents/HomeComponents/HeroSection/HeroSection";
// import WhyChooseUs from "@/components/UnusedComponents/HomeComponents/WhyChooseUs/WhyChooseUs";
// import WhyUseCapitalHub from "@/components/UnusedComponents/HomeComponents/WhyUseCapitalHub/WhyUseCapitalHub";
// import ClientManagement from "@/components/UnusedComponents/HomeComponents/ClientManagement/ClientManagement";
// import AboutUs from "@/components/UnusedComponents/HomeComponents/About/About";

const Home = () => {
	useEffect(() => {
		document.title = "Services | The Capital Hub";
	}, []);

	return (
		<div className="w-full h-full overflow-y-auto overflow-x-hidden  pt-10">
			{/* <HeroSection />
			<WhyChooseUs />
			<WhyUseCapitalHub />
			<ClientManagement />
			<AboutUs /> */}
			<h1 className="text-center">Not Needed - Services</h1>
		</div>
	);
};

export default Home;
