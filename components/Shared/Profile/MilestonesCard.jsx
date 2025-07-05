"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Building, LinkIcon } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

import OneLink from "@/public/Images/Milestone/OneLink.png";
import Linkedin from "@/public/Images/Milestone/Linkedin.png";
import Network from "@/public/Images/Milestone/Network.png";
import Profile from "@/public/Images/Milestone/Profile.png";
import Document from "@/public/Images/Milestone/Document.png";
import FirstPost from "@/public/Images/Milestone/FirstPost.png";

const milestones = [
	{
		id: 1,
		title:
			"Your Profile is successfully created, please complete the remaining profile",
		icon: User,
		progress: 100,
		buttonText: "User profile",
		buttonLink: "/profile",
		image: Profile.src,
	},
	{
		id: 2,
		title:
			"Company Profile is successfully created, please complete the remaining details",
		icon: Building,
		progress: 89,
		buttonText: "Company profile",
		buttonLink: "/company-profile",
		image: Network.src,
	},
	{
		id: 3,
		title: "Fill all details to complete Onelink profile.",
		icon: LinkIcon,
		progress: 100,
		buttonText: "One link",
		buttonLink: "/onelink",
		image: OneLink.src,
	},
	{
		id: 4,
		title:
			"Upload your business related documents to get your Onelink profile ready to share.",
		icon: LinkIcon,
		progress: 100,
		buttonText: "Upload documents",
		buttonLink: "/upload-documents",
		image: Document.src,
	},
	{
		id: 5,
		title:
			"Hola! Create your first post to share your experience with Capital Hub.",
		icon: LinkIcon,
		progress: 100,
		buttonText: "Create post",
		buttonLink: "/create-post",
		image: FirstPost.src,
	},
];

export default function MilestonesCard({ user }) {
	console.log("user", user);
	const { highlightColor } = useCurrentSection();

	const milestone = [
		user.milestone_profile,
		user.milestone_company,
		user.milestone_onelink,
		user.milestone_documents,
		user.milestone_posts,
	];

	console.log("milestone", milestone);

	const CircularProgress = ({ progress }) => {
		const circumference = 2 * Math.PI * 20;
		const strokeDasharray = circumference;
		const strokeDashoffset = circumference - (progress / 100) * circumference;

		return (
			<div className="relative w-16 h-16">
				<svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 44 44">
					<circle
						cx="22"
						cy="22"
						r="20"
						stroke="currentColor"
						strokeWidth="3"
						fill="none"
						className="text-white"
					/>
					<circle
						cx="22"
						cy="22"
						r="20"
						stroke="currentColor"
						strokeWidth="3"
						fill="none"
						strokeDasharray={strokeDasharray}
						strokeDashoffset={strokeDashoffset}
						className={`text-${highlightColor}-500 transition-all duration-300`}
						strokeLinecap="round"
					/>
				</svg>
				<div className="absolute inset-0 flex items-center justify-center">
					<span className="text-xs font-semibold">{progress}%</span>
				</div>
			</div>
		);
	};

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<h2 className="text-xl font-semibold">Milestones</h2>
			</CardHeader>
			<CardContent>
				<div className="space-y-6">
					{milestone.map((milestone, index) => (
						<motion.div
							key={milestone.name}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.1 }}
							className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-4"
						>
							<div className="flex items-start gap-4">
								<img
									src={milestone.image || "/placeholder.svg"}
									alt=""
									className="w-12 h-12 rounded-full object-cover"
								/>
								<div className="flex-1">
									<p className="text-sm leading-relaxed">
										{milestone.description}
									</p>
								</div>
								<CircularProgress progress={milestone.completion} />
							</div>

							<div className="flex justify-center">
								<Button
									size="sm"
									className={`w-[120px] bg-${highlightColor}-600 hover:bg-${highlightColor}-700 px-6`}
									asChild
								>
									<a href="#">{milestone.name}</a>
								</Button>
							</div>
						</motion.div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
