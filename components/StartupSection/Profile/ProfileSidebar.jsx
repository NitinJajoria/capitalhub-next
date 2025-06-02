"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	MapPin,
	Share2,
	MessageSquare,
	Users,
	Briefcase,
	GraduationCap,
	Calendar,
	Activity,
} from "lucide-react";
import { formatConnectionCount } from "@/lib/utils";

export default function ProfileSidebar({
	userData,
	isPrivate,
	onShare,
	onConnect,
	onScrollToSection,
	activeSection,
}) {
	const [connectionStatus, setConnectionStatus] = useState("Connect");

	const handleConnect = () => {
		setConnectionStatus((prev) => (prev === "Connect" ? "Request Sent" : prev));
		onConnect();
	};

	const navItems = [
		{ id: "about", label: "About", icon: <Users className="h-4 w-4" /> },
		{
			id: "company",
			label: "Company",
			icon: <Briefcase className="h-4 w-4" />,
		},
		{
			id: "experience",
			label: "Experience",
			icon: <Briefcase className="h-4 w-4" />,
		},
		{
			id: "education",
			label: "Education",
			icon: <GraduationCap className="h-4 w-4" />,
		},
		{ id: "events", label: "Events", icon: <Calendar className="h-4 w-4" /> },
		{
			id: "activity",
			label: "Activity",
			icon: <Activity className="h-4 w-4" />,
		},
	];

	if (userData?.isInvestor) {
		navItems.push({
			id: "startups",
			label: "Startups Invested",
			icon: <Briefcase className="h-4 w-4" />,
		});
	}

	return (
		<div className="h-full">
			<div className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md h-full overflow-y-auto relative">
				<div className="flex flex-col items-center text-center">
					<Avatar className="h-40 w-40 mb-4">
						<AvatarImage
							src={userData?.profilePicture || "/placeholder.svg"}
							alt={userData?.firstName}
							className="w-full h-full object-cover"
						/>
						<AvatarFallback>
							{userData?.firstName?.[0]}
							{userData?.lastName?.[0]}
						</AvatarFallback>
					</Avatar>

					<h1 className="text-2xl font-bold">
						{userData?.firstName} {userData?.lastName}
					</h1>

					<p className="text-muted-foreground mt-1">
						{userData?.designation}{" "}
						{userData?.startUp?.company && `of ${userData?.startUp?.company}`}
						{userData?.investor?.companyName &&
							`of ${userData?.investor?.companyName}`}
					</p>

					<div className="flex items-center mt-2 text-sm text-muted-foreground">
						<MapPin className="h-4 w-4 mr-1" />
						<span>{userData?.location || "Mumbai"}</span>
					</div>

					{isPrivate && (
						<div className="mt-4 w-full">
							<div className="bg-primary/10 text-primary rounded-md px-3 py-2 text-sm">
								{userData?.email}
							</div>
						</div>
					)}

					<div className="flex gap-2 mt-4 w-full">
						{!isPrivate && (
							<Button
								className={`flex-1 ${
									connectionStatus !== "Connect"
										? "bg-green-600 hover:bg-green-700"
										: "bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
								}`}
								onClick={handleConnect}
							>
								{connectionStatus}
							</Button>
						)}

						{/* {!isPrivate && (
							<Button variant="outline" className="flex-1">
								<MessageSquare className="h-4 w-4" />
							</Button>
						)} */}
					</div>

					<div className="flex flex-col gap-4 w-full mt-6 text-center">
						<div className="flex justify-between">
							<p className="text-muted-foreground text-lg">Experience</p>
							<p className="font-medium">
								{userData?.yearsOfExperience || "0.7"} years
							</p>
						</div>
						<div className="flex justify-between">
							<p className="text-muted-foreground text-lg">Connections</p>
							<p className="font-medium">
								{formatConnectionCount(userData?.connections?.length || 0)}
							</p>
						</div>
						<div className="flex justify-between">
							<p className="text-muted-foreground text-lg">Company</p>
							<p className="font-medium truncate">
								{userData?.startUp?.company ||
									userData?.investor?.companyName ||
									"Royce"}
							</p>
						</div>
					</div>

					{/* Navigation Menu */}
					{/* <div className="w-full mt-6 border-t pt-4">
						<nav className="space-y-1">
							{navItems.map((item) => {
								// Only show items that have corresponding data
								const hasData =
									userData?.[item.id === "company" ? "startUp" : item.id]
										?.length > 0 ||
									userData?.[item.id === "company" ? "investor" : item.id]
										?.length > 0 ||
									item.id === "about";

								if (!hasData && item.id !== "about") return null;

								return (
									<button
										key={item.id}
										onClick={() => onScrollToSection(item.id)}
										className={`flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors
                      ${
												activeSection === item.id
													? "bg-primary text-primary-foreground"
													: "hover:bg-muted"
											}`}
									>
										{item.icon}
										<span className="ml-3">{item.label}</span>
									</button>
								);
							})}
						</nav>
					</div> */}
				</div>

				<Button
					variant="default"
					className="w-14 h-14 absolute top-4 right-4 bg-gradient-to-r from-[#fd5901] to-[#9306ff] rounded-full hover:-translate-y-1 hover:translate-x-1 transition-transform cursor-pointer"
					onClick={onShare}
				>
					<Share2 size={30} className="h-8 w-8" />
				</Button>
			</div>
		</div>
	);
}
