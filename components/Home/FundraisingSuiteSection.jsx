"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import {
	Home,
	Building2,
	Search,
	Link2,
	ChevronLeft,
	ChevronRight,
	Users,
	BookOpen,
	BarChart3,
	Newspaper,
} from "lucide-react";
import Image from "next/image";
import videocard from "../../public/Images/websiteImages/video-card.png";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Import CSS for react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Reusable TabItem component
const TabItem = ({ value, label, icon, activeTab }) => {
	return (
		<TabsTrigger
			value={value}
			className={`rounded-xl border ${
				activeTab === value
					? "border-orange-500 bg-orange-500/60 text-white"
					: "border-gray-800 bg-black/20 text-gray-400"
			} h-16 data-[state=active]:bg-[#FF752B1A] data-[state=active]:text-orange-500 data-[state=active]:shadow-xl`}
		>
			<div className="flex items-center">
				{icon}
				<span>{label}</span>
			</div>
		</TabsTrigger>
	);
};

export function FundraisingSuiteSection() {
	const [activeTab, setActiveTab] = useState("feed");
	const [sliderRef, setSliderRef] = useState(null);

	const carouselImages = [
		{ id: 1, image: videocard, alt: "Dashboard View 1" },
		{ id: 2, image: videocard, alt: "Dashboard View 2" },
		{ id: 3, image: videocard, alt: "Dashboard View 3" },
		{ id: 4, image: videocard, alt: "Dashboard View 4" },
	];

	// Define the tabs configuration
	const tabs = [
		{ value: "feed", label: "Feed", icon: <Home className="w-5 h-5 mr-2" /> },
		{
			value: "company",
			label: "Company",
			icon: <Building2 className="w-5 h-5 mr-2" />,
		},
		{
			value: "explore",
			label: "Explore",
			icon: <Search className="w-5 h-5 mr-2" />,
		},
		{
			value: "onelink",
			label: "Onelink",
			icon: <Link2 className="w-5 h-5 mr-2" />,
		},
		{
			value: "community",
			label: "Community",
			icon: <Users className="w-5 h-5 mr-2" />,
		},
		{
			value: "resources",
			label: "Resources",
			icon: <BookOpen className="w-5 h-5 mr-2" />,
		},
		{
			value: "campaign",
			label: "Campaign",
			icon: <BarChart3 className="w-5 h-5 mr-2" />,
		},
		{
			value: "news",
			label: "News",
			icon: <Newspaper className="w-5 h-5 mr-2" />,
		},
	];

	// Get visible tabs based on position
	const getVisibleTabs = (position) => {
		if (position === "top") {
			return tabs.slice(0, 4);
		} else {
			return tabs.slice(4);
		}
	};

	// Settings for the react-slick carousel
	const sliderSettings = {
		dots: false,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 3000,
		fade: true,
		cssEase: "linear",
		arrows: false,
	};

	return (
		<section className="py-20 relative overflow-hidden">
			<div className="absolute inset-0 bg-linear-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<motion.div
					className="text-center mb-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Your All-in-One Fundraising Suite
					</h2>
					<p className="text-gray-400 max-w-3xl mx-auto">
						Close faster — Unlock powerful tools designed to streamline your
						raise
					</p>
				</motion.div>

				<Tabs
					defaultValue="feed"
					className="max-w-5xl mx-auto"
					onValueChange={setActiveTab}
				>
					<TabsList className="grid grid-cols-4 gap-4 bg-transparent h-auto mb-8">
						{getVisibleTabs("top").map((tab) => (
							<TabItem
								key={tab.value}
								value={tab.value}
								label={tab.label}
								icon={tab.icon}
								activeTab={activeTab}
							/>
						))}
					</TabsList>

					<div className="relative">
						<motion.div
							className="w-[80%] mx-auto"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							viewport={{ once: true }}
						>
							<div className="aspect-video relative">
								<Slider
									ref={(slider) => setSliderRef(slider)}
									{...sliderSettings}
								>
									{carouselImages.map((item) => (
										<div key={item.id} className="outline-hidden">
											<div className="flex items-center justify-center">
												<Image
													src={item.image}
													alt={item.alt}
													className="w-full h-full rounded-xl shadow-lg object-contain"
												/>
											</div>
										</div>
									))}
								</Slider>
							</div>
						</motion.div>

						{/* Custom navigation buttons positioned at middle sides */}
						<Button
							variant="outline"
							size="icon"
							className="rounded-full bg-black/60 border-gray-800 hover:bg-gray-900 hover:border-gray-700 absolute top-1/2 left-4 transform -translate-y-1/2"
							onClick={() => sliderRef?.slickPrev()}
						>
							<ChevronLeft className="h-4 w-4" />
						</Button>
						<Button
							variant="outline"
							size="icon"
							className="rounded-full bg-black/60 border-gray-800 hover:bg-gray-900 hover:border-gray-700 absolute top-1/2 right-4 transform -translate-y-1/2"
							onClick={() => sliderRef?.slickNext()}
						>
							<ChevronRight className="h-4 w-4" />
						</Button>
					</div>

					<TabsList className="grid grid-cols-4 gap-4 bg-transparent h-auto mt-8">
						{getVisibleTabs("bottom").map((tab) => (
							<TabItem
								key={tab.value}
								value={tab.value}
								label={tab.label}
								icon={tab.icon}
								activeTab={activeTab}
							/>
						))}
					</TabsList>
				</Tabs>
			</div>
		</section>
	);
}
