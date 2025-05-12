import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import OneLink from "@/public/Images/Milestone/OneLink.png";
import Linkedin from "@/public/Images/Milestone/Linkedin.png";
import Network from "@/public/Images/Milestone/Network.png";
import Profile from "@/public/Images/Milestone/Profile.png";

export default function MilestoneCards({
	pageTheme = "startup",
	userData = {
		name: "Nitin Kumar",
		position: "Full Stack Developer Intern",
		profileImage: Avatar1,
		level: 3,
		maxLevel: 10,
	},
}) {
	// Theme configuration based on pageTheme
	const themeConfig = {
		startup: {
			accent: "bg-orange-500",
			hover: "hover:bg-orange-600",
			text: "text-white",
		},
		investor: {
			accent: "bg-lime-500",
			hover: "hover:bg-lime-600",
			text: "text-black",
		},
	};

	const theme = themeConfig[pageTheme === "startup" ? "startup" : "investor"];

	// Milestone data
	const milestones = [
		{ name: "Onelink", progress: 100, icon: OneLink },
		{ name: "Company Profile", progress: 89, icon: Linkedin },
		{ name: "Post", progress: 100, icon: Network },
		{ name: "Profile", progress: 100, icon: Profile },
	];

	// User journey data
	const userJourney = {
		levelProgress: (userData.level / userData.maxLevel) * 100,
		nextMilestone: "First Post",
		requirement: "1 posts count",
	};

	return (
		<div className="flex flex-col gap-6">
			{/* Milestone Card */}
			<motion.div
				className="bg-[var(--background-tertiary)] rounded-xl overflow-hidden"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
			>
				<div className="p-5">
					<h3 className="text-lg font-semibold mb-4">Milestone</h3>

					<div className="grid grid-cols-4 gap-2 mb-4">
						{milestones.map((milestone, index) => (
							<motion.div
								key={index}
								className="flex flex-col items-center bg-zinc-900 rounded-full py-2"
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.2, delay: index * 0.1 }}
							>
								<div className="relative mb-3">
									<div className="w-12 h-12 rounded-full bg-zinc-500 flex items-center justify-center mb-2">
										<Image
											src={milestone.icon.src}
											alt={milestone.name}
											width={48}
											height={48}
											className="w-full h-full rounded-full object-cover cursor-pointer"
										/>
									</div>
									<div className="w-full h-1 bg-gray-700 absolute -bottom-1 rounded-full overflow-hidden">
										<div
											className={theme.accent}
											style={{
												width: `${milestone.progress}%`,
												height: "100%",
											}}
										/>
									</div>
								</div>
								<span className="text-center text-xs text-gray-400 mb-2 flex-grow flex items-center">
									{milestone.name}
								</span>
								<span className="text-xs text-gray-400">
									{milestone.progress}%
								</span>
							</motion.div>
						))}
					</div>

					<Button
						className={`w-full mt-2 ${theme.accent} ${theme.hover} ${theme.text}`}
					>
						Show all Milestone
					</Button>
				</div>
			</motion.div>

			{/* User Journey Card */}
			<motion.div
				className="bg-[var(--background-tertiary)] rounded-xl overflow-hidden"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, delay: 0.2 }}
			>
				<div className="p-5">
					<div className="flex items-center mb-6">
						<Avatar className="h-10 w-10 mr-3">
							<AvatarImage
								src={userData.profileImage.src}
								alt={userData.name}
							/>
							<AvatarFallback className="bg-zinc-700">NK</AvatarFallback>
						</Avatar>

						<div className="flex-1">
							<h3 className="text-sm font-medium">{userData.name}</h3>
							<p className="text-xs text-gray-400">{userData.position}</p>
						</div>

						<div
							className={`${theme.accent} ${theme.text} w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm`}
						>
							{userData.level}
						</div>
					</div>

					<div className="mb-6 relative">
						<div className="h-2 bg-zinc-700 rounded-md overflow-hidden mb-6">
							<div
								className={theme.accent}
								style={{
									width: `${userJourney.levelProgress}%`,
									height: "100%",
								}}
							/>
						</div>

						<div className="flex justify-between text-xs text-gray-400">
							<span>Level {userData.level}</span>
							<div className="bg-zinc-700 text-xs px-3 py-1 rounded absolute left-1/2 transform -translate-x-1/2 -mt-10">
								Next: {userJourney.nextMilestone}
							</div>
							<span>(Level {userData.maxLevel})</span>
						</div>
					</div>

					<motion.div
						className="bg-zinc-900 p-4 rounded-lg"
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.2, delay: 0.3 }}
					>
						<p className="text-sm mb-1">
							Next milestone: {userJourney.nextMilestone}
						</p>
						<p className="text-xs text-gray-400">
							Required: {userJourney.requirement}
						</p>
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
}
