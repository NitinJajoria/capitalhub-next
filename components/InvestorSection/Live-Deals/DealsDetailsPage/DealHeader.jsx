"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
	Users,
	MapPin,
	Calendar,
	ExternalLink,
	Star,
	LinkIcon,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function DealHeader({ deal, isInterested, onInterestToggle }) {
	const formatDate = (dateString) => {
		return new Date(dateString).getFullYear();
	};

	const [oneLinkStatus, setOneLinkStatus] = useState("idle"); // idle, pending, approved, rejected

	return (
		<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
			<Card className="p-6 bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
				<div className="flex flex-col lg:flex-row items-start gap-6">
					<div className="relative">
						<Image
							src={deal.startupId.logo || "/placeholder.svg"}
							alt={deal.startupId.company}
							width={120}
							height={120}
							className="w-20 h-20 rounded-xl object-cover shadow-lg"
						/>
						{deal.featured && (
							<Badge className="absolute -top-2 -right-2 bg-lime-500 hover:bg-lime-600 shadow-lg">
								<Star className="w-3 h-3 mr-1" />
								Featured
							</Badge>
						)}
					</div>

					<div className="flex-1">
						<div className="flex items-center gap-3 mb-2">
							<h1 className="text-3xl font-bold">
								{deal.startupId.company}
							</h1>
							<Badge
								variant="outline"
								className="text-sm border-lime-500/50 text-lime-700"
							>
								{deal.startupId.sector}
							</Badge>
						</div>

						<h2 className="text-xl mb-3">{deal.name}</h2>

						<div className="flex flex-wrap items-center gap-4 text-sm mb-4">
							<div className="flex items-center gap-1">
								<Users className="w-4 h-4 text-lime-500" />
								<span>{deal.startupId.noOfEmployees} employees</span>
							</div>
							<div className="flex items-center gap-1">
								<MapPin className="w-4 h-4 text-lime-500" />
								<span>Bangalore, India</span>
							</div>
							<div className="flex items-center gap-1">
								<Calendar className="w-4 h-4 text-lime-500" />
								<span>Founded {formatDate(deal.createdAt)}</span>
							</div>
						</div>

						<p className="mb-6 leading-relaxed line-clamp-3">
							{deal.startupId.description}
						</p>

						<div className="flex flex-wrap gap-3">
							<Button
								className={`${
									isInterested
										? "bg-red-500 hover:bg-red-600"
										: "bg-lime-500 hover:bg-lime-600"
								} transition-all duration-200 cursor-pointer`}
								onClick={onInterestToggle}
							>
								{isInterested ? "Remove Interest" : "Show Interest"}
							</Button>

							<Button
								variant="outline"
								className="gap-2 border-lime-500/50 hover:bg-lime-500/20 cursor-pointer"
							>
								<ExternalLink className="w-4 h-4" />
								Connect with Founder
							</Button>

							{deal.upcomingPitchDay && (
								<Button
									variant="outline"
									className="gap-2 border-lime-500/50 hover:bg-lime-500/20 cursor-pointer"
								>
									<Calendar className="w-4 h-4" />
									Join Pitch Day
								</Button>
							)}

							<Button
								variant="outline"
								className="gap-2 border-amber-500/50 hover:bg-amber-500/20 cursor-pointer text-amber-700"
								onClick={() => setOneLinkStatus("pending")}
								disabled={oneLinkStatus === "pending"}
							>
								<LinkIcon className="w-4 h-4" />
								{oneLinkStatus === "pending"
									? "OneLink Request Pending..."
									: oneLinkStatus === "approved"
									? "Access OneLink"
									: oneLinkStatus === "rejected"
									? "OneLink Request Rejected"
									: "Request OneLink"}
							</Button>
						</div>
					</div>
				</div>
			</Card>
		</motion.div>
	);
}
