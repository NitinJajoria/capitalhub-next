import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SquareChevronUp, SquareChevronDown } from "lucide-react";

import StartupSpotlightBg from "@/public/Images/Startup-Spotlight/StartupSpotlightBg.png";
import StartupLogo from "@/public/Images/Startup-Spotlight/StartupLogo.png";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";
import firstPlaceImg from "@/public/Images/Startup-Spotlight/firstPlace.png";
import secondPlaceImg from "@/public/Images/Startup-Spotlight/secondPlace.png";
import thirdPlaceImg from "@/public/Images/Startup-Spotlight/thirdPlace.png";
import GoldenBg from "@/public/Images/Startup-Spotlight/GoldenBg.jpg";
import SilverBg from "@/public/Images/Startup-Spotlight/SilverBg.jpg";
import RoastIcon from "@/public/Images/Startup-Spotlight/RoastIcon.png";
import CheerUpIcon from "@/public/Images/Startup-Spotlight/CheerUpIcon.png";

const StartupCard = ({
	company,
	logo,
	description,
	categories,
	likes,
	comments,
	featured = false,
	rank,
	Avatar,
}) => {
	return (
		<motion.div
			className={`p-6 rounded-xl mb-6 ${
				rank === 1
					? "bg-[url('/Images/Startup-Spotlight/GoldenBg.jpg')] bg-cover bg-center bg-no-repeat border border-white/20]"
					: rank === 2
					? "bg-[url('/Images/Startup-Spotlight/SilverBg.jpg')] bg-cover bg-center bg-no-repeat border border-white/20"
					: "bg-[#CE8946] border border-white/20"
			} relative`}
			whileHover={{ scale: 1.02 }}
			transition={{ duration: 0.2 }}
		>
			{rank && (
				<div className="absolute -top-3 right-2 h-10 w-10 flex items-center justify-center">
					<Image
						src={
							rank === 1
								? firstPlaceImg
								: rank === 2
								? secondPlaceImg
								: thirdPlaceImg
						}
						alt="Rank"
						width={40}
						height={40}
						className="object-contain"
					/>
				</div>
			)}

			<div className="flex items-center gap-4 mb-4">
				<div className="h-14 w-14 flex items-center justify-center overflow-hidden">
					<Image
						src={logo}
						alt={`${company} logo`}
						width={50}
						height={50}
						className="object-contain"
					/>
				</div>
				<div>
					<h3
						className={`text-xl font-bold ${
							featured ? "text-amber-800" : "text-gray-700"
						}`}
					>
						{company}
					</h3>
					<div className="flex gap-2 mt-1">
						{categories.map((category, idx) => (
							<Badge
								key={idx}
								variant="outline"
								className={`text-xs ${
									featured
										? "bg-amber-200 text-amber-800"
										: "bg-gray-700 text-gray-300"
								}`}
							>
								{category}
							</Badge>
						))}
					</div>
				</div>
			</div>

			{/* <p
				className={`text-sm mb-4 ${
					featured ? "text-amber-800/80" : "text-gray-700"
				}`}
			>
				{description}
			</p> */}

			<div className="flex items-center gap-3 mt-2">
				<div className="w-8 h-8 rounded-full overflow-hidden">
					<Image
						src={Avatar}
						alt="User avatar"
						width={32}
						height={32}
						className="object-cover"
					/>
				</div>
				<div className="flex-1 flex justify-between items-center">
					<span
						className={`text-sm ${
							featured ? "text-amber-800/70" : "text-gray-700"
						}`}
					>
						Just Say 'Let's Start' - and the magic begins...
					</span>
					<div className="flex gap-3">
						<span
							className={`text-xs flex items-center gap-1 ${
								featured ? "text-amber-800/70" : "text-gray-700"
							}`}
						>
							<SquareChevronUp className="h-4 w-4" />
							{comments}
						</span>
						<span
							className={`text-xs flex items-center gap-1 ${
								featured ? "text-amber-800/70" : "text-gray-700"
							}`}
						>
							{/* <SquareChevronDown className="h-4 w-4" /> */}
							<Image src={RoastIcon} alt="Roast Icon" width={16} height={16} />
							{likes}
						</span>
					</div>
				</div>
			</div>
		</motion.div>
	);
};

const StartupSpotlight = () => {
	const spotlightRef = useRef(null);

	// All startups show Fisdom as in the image
	const startups = [
		{
			company: "Fisdom",
			logo: StartupLogo.src,
			description: "Just Say 'Let's Start' - and the magic begins...",
			categories: ["Idea", "FinTech"],
			likes: "1.5k",
			comments: "2k",
			featured: true,
			rank: 1,
			Avatar: Avatar1.src,
		},
		{
			company: "Fisdom",
			logo: StartupLogo.src,
			description: "Just Say 'Let's Start' - and the magic begins...",
			categories: ["Idea", "FinTech"],
			likes: "1.5k",
			comments: "2k",
			featured: false,
			rank: 2,
			Avatar: Avatar2.src,
		},
		{
			company: "Fisdom",
			logo: StartupLogo.src,
			description: "Just Say 'Let's Start' - and the magic begins...",
			categories: ["Idea", "FinTech"],
			likes: "1.5k",
			comments: "2k",
			featured: true,
			rank: 3,
			Avatar: Avatar3.src,
		},
	];

	// Animation for the title
	const titleVariants = {
		hidden: { opacity: 0, y: -20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.6 },
		},
	};

	// Button animation
	const buttonVariants = {
		hidden: { opacity: 0, scale: 0.9 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: { duration: 0.5, ease: "easeOut", delay: 0.4 },
		},
		hover: {
			scale: 1.05,
			transition: { duration: 0.2 },
		},
		tap: {
			scale: 0.95,
			transition: { duration: 0.1 },
		},
	};

	return (
		<div
			className="relative py-4 overflow-hidden px-4 border border-b-white/20 border-transparent"
			ref={spotlightRef}
		>
			<div className="flex flex-col items-center justify-center">
				<Image
					src={StartupSpotlightBg}
					alt="Spotlight background"
					width={1920}
					height={1080}
					className="w-full h-full object-cover"
				/>

				<motion.div
					variants={buttonVariants}
					whileHover="hover"
					whileTap="tap"
					className="text-center mb-4"
				>
					<Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6">
						<Image
							src={CheerUpIcon}
							alt="Cheer Up Icon"
							width={24}
							height={24}
						/>
						April Winners
					</Button>
				</motion.div>
			</div>

			<div className="mt-4">
				<div className="flex flex-col w-full mx-auto space-y-6">
					{startups.map((startup, index) => (
						<StartupCard key={index} {...startup} />
					))}
				</div>
			</div>
		</div>
	);
};

export default StartupSpotlight;
