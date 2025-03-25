import React from "react";
import HeroSection from "@/components/HomeComponents/HeroSection/HeroSection";
import WhyChooseUs from "@/components/HomeComponents/WhyChooseUs/WhyChooseUs";
import WhyUseCapitalHub from "@/components/HomeComponents/WhyUseCapitalHub/WhyUseCapitalHub";
import ClientManagement from "@/components/HomeComponents/ClientManagement/ClientManagement";
import AboutUs from "@/components/HomeComponents/About/About";
import "./home.scss"; // Ensure styles are correctly applied

const Home = () => {
  return (
    <div className="home-container">
      <HeroSection />
      <WhyChooseUs />
      <WhyUseCapitalHub />
      <ClientManagement />
      <AboutUs />
    </div>
  );
};

export default Home;
