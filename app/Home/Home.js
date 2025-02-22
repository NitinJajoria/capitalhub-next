"use client"; // Ensures this is a Client Component

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation"; // ✅ Correct for App Router
import "./home.scss"; // ✅ Keeping SCSS global

import Features from "@/components/WebsiteComponents/LandingPage/Features/Features";
import LandingHero from "@/components/WebsiteComponents/LandingPage/LandingHero/LandingHero";
import WhyChooseUsCard from "./HomeNew/Components/WhyChooseUs/WhyChooseUs";
import { selectIsMobileApp } from "@/store/features/design/designSlice";
import featuresData  from "@/constants/LandingPageFeatures";

const Home = () => {
  const isMobileApp = useSelector(selectIsMobileApp);
  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const router = useRouter();

  // Handle Mobile App Navigation
  useEffect(() => {
    if (isMobileApp) {
      if (loggedInUser) {
        router.push(loggedInUser.isInvestor === "true" ? "/investor/home" : "/home");
      } else {
        router.push("/login");
      }
    }
  }, [isMobileApp, loggedInUser, router]);

  return (
    <>
      {/* Hero section */}
      <div className="container mb-md-5">
        <LandingHero />
      </div>

      {/* Why Choose Us */}
      <div className="container-fluid why_choose_us_container">
        <div className="container">
          <WhyChooseUsCard />
        </div>
      </div>

      {/* Features Section */}
      <div className="container-fluid m-0 p-0">
        <div className="container my-0 mx-auto px-xl-0 px-3 py-4">
          <Features dataObject={featuresData.onelink} btnClass="btn-purple" ltr={true} />
          <Features dataObject={featuresData.angel} btnClass="btn-green" ltr={false} />
          <Features dataObject={featuresData.manageTeam} btnClass="btn-purple" ltr={true} />
          <Features dataObject={featuresData.manageClient} btnClass="btn-green" ltr={false} />
          <Features dataObject={featuresData.manageInvestor} btnClass="btn-black" ltr={true} />
          <Features dataObject={featuresData.growthive} btnClass="btn-orange" ltr={false} />
        </div>
      </div>

      
    </>
  );
};

export default Home;
