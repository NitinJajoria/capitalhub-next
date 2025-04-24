"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FeatureCard } from "./FeatureCard";
import AnimatedHeroBackground from "@/components/AnimatedHeroBackground";
import Avatar1 from "../../public/Images/avatars/Avatar1.jpg";
import Avatar2 from "../../public/Images/avatars/Avatar2.png";
import Avatar3 from "../../public/Images/avatars/Avatar3.jpg";
import Avatar4 from "../../public/Images/avatars/Avatar4.png";
import Avatar5 from "../../public/Images/avatars/Avatar5.png";
import TrustedUsers from "@/components/Shared/TrustedUsers";

export function HeroSection() {
	const [activeText, setActiveText] = useState(0);
	const textOptions = ["Discover", "Invest", "Grow"];
	// const Avatars = [Avatar1, Avatar2, Avatar3, Avatar4, Avatar5];

	useEffect(() => {
		const interval = setInterval(() => {
			setActiveText((prev) => (prev + 1) % textOptions.length);
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<section className="relative min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden">
			{/* Animated background */}
			{/* <div className="absolute inset-0 bg-linear-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,100,0.1),transparent_70%)]"></div>
			</div> */}

			<AnimatedHeroBackground />
			<div className="absolute inset-0 bg-black/40 -z-10" />
			<div className="w-full h-full bg-gradient absolute bottom-0 left-0 -z-10" />

			{/* Trusted by users */}
			{/* <div className="relative z-10 mb-8 mt-4 flex items-center justify-center p-2 bg-black/40 rounded-full">
				<div className="flex -space-x-2">
					{Avatars.map((pic, i) => (
						<Avatar key={i} className="border-2 border-white w-10 h-10">
							<AvatarImage src={pic.src} />
							<AvatarFallback>U{i + 1}</AvatarFallback>
						</Avatar>
					))}
				</div>
				<div className="ml-4 text-sm">
					<span>Trusted by </span>
					<span className="text-green-400 font-semibold">30 Crores</span>
					<span> User's</span>
				</div>
			</div> */}
			<TrustedUsers
				className="my-8"
				countColor="text-green-500"
				animationDelay={0.1}
			/>

			{/* Main heading */}
			<div className="container relative z-10 text-center px-8">
				<h1 className="text-4xl md:text-6xl font-bold mb-4">
					<AnimatePresence mode="wait">
						<motion.span
							key={activeText}
							className="inline-block bg-linear-to-b from-green-500 to-white bg-clip-text text-transparent leading-[108px]"
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							exit={{ y: -20, opacity: 0 }}
							transition={{ duration: 0.5 }}
						>
							{textOptions[activeText]}.
						</motion.span>
					</AnimatePresence>
				</h1>

				<h2 className="text-4xl md:text-5xl font-bold mb-4">
					Your Gateway to High-Potential
				</h2>
				<h2 className="text-4xl md:text-5xl font-semibold mb-8">
					<span className="bg-linear-to-r from-green-500 via-white to-green-500 bg-clip-text text-transparent">
						Startups & Exclusive Deals
					</span>
				</h2>

				<p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6">
					Get direct access to vetted startups, real-time deal flow, and a
					powerful investor community—designed to simplify your investment
					journey.
				</p>
			</div>

			{/* Feature cards */}
			<div className="container grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative z-10 px-8 transition-transform">
				<FeatureCard
					icon="Zap"
					title="Exclusive startup deals before anyone else"
					description="An anonymous description of your startup to get the investor interested"
					className=" hover:bg-green-950/40 border-none hover:border-green-900/50 transform hover:scale-105 transition-all"
				>
					<div className="w-full mt-4 mx-auto flex justify-center">
						<button className=" hover:bg-green-900/50 border border-green-900/50 px-4 py-2 rounded-full text-sm font-medium transition-colors">
							Portfolio
						</button>
					</div>
				</FeatureCard>

				<FeatureCard
					icon="LineChart"
					title="Effortless portfolio tracking & insights"
					description="An anonymous description of your startup to get the investor interested"
					className=" hover:bg-green-950/40 border-none hover:border-green-900/50 transform hover:scale-105 transition-all"
				>
					<div className="w-full mt-4 mx-auto flex justify-center">
						<button className=" hover:bg-green-900/50 border border-green-900/50 px-4 py-2 rounded-full text-sm font-medium transition-colors">
							Portfolio
						</button>
					</div>
				</FeatureCard>

				<FeatureCard
					icon="Users"
					title="Connect with innovative founders"
					description="An anonymous description of your startup to get the investor interested"
					className=" hover:bg-green-950/40 border-none hover:border-green-900/50 transform hover:scale-105 transition-all"
				>
					<div className="w-full mt-4 mx-auto flex justify-center">
						<button className=" hover:bg-green-900/50 border border-green-900/50 px-4 py-2 text-sm font-medium transition-colors rounded-full">
							Portfolio
						</button>
					</div>
				</FeatureCard>
			</div>
		</section>
	);
}
