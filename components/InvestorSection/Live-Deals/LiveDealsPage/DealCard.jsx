"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Users, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const DealCard = ({ deal, index }) => {
	const formatCurrency = (amount) => {
		const value = Number.parseInt(amount);
		if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
		if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
		return `₹${value.toLocaleString()}`;
	};

	const totalProposed = deal.interestedInvestors.reduce(
		(sum, inv) => sum + inv.proposedInvestment,
		0
	);

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, delay: index * 0.1 }}
			whileHover={{ y: -4 }}
			className="group"
		>
			<Card className="p-6 h-full bg-[var(--background-secondary)] border-2 border-white/20 hover:border-lime-500/50 transition-all duration-300 hover:shadow-lg">
				<div className="flex items-start gap-4 mb-4">
					<div className="relative">
						<Image
							src={deal.startupId.logo || "/placeholder.svg"}
							alt={deal.startupId.company}
							width={80}
							height={80}
							className="w-20 h-20 rounded-xl object-cover"
						/>
						{deal.featured && (
							<Badge className="absolute -top-2 -right-2 bg-lime-500 hover:bg-lime-600">
								Featured
							</Badge>
						)}
					</div>
					<div className="flex-1">
						<div className="flex items-center gap-2 mb-1">
							<h3 className="text-xl font-bold">{deal.startupId.company}</h3>
							<Badge
								variant="default"
								className="text-xs bg-[var(--background-tertiary)]"
							>
								{deal.startupId.sector}
							</Badge>
						</div>
						<p className="text-sm mb-2">{deal.name}</p>
						<div className="flex items-center gap-4 text-sm">
							<div className="flex items-center gap-1">
								<Users className="w-4 h-4" />
								<span>{deal.startupId.noOfEmployees} employees</span>
							</div>
							<div className="flex items-center gap-1">
								<MapPin className="w-4 h-4" />
								<span>Bangalore, India</span>
							</div>
						</div>
					</div>
				</div>

				<p className="text-sm mb-4 line-clamp-3">
					{deal.startupId.description}
				</p>

				<div className="grid grid-cols-3 gap-3 mb-4">
					{deal.highlights.slice(0, 3).map((highlight, idx) => (
						<div
							key={idx}
							className="text-center p-2 bg-[var(--background-tertiary)] rounded-lg"
						>
							<div className="text-sm font-semibold">{highlight.value}</div>
							<div className="text-xs">{highlight.key}</div>
						</div>
					))}
				</div>

				<div className="flex items-center justify-between mb-4">
					<div>
						<div className="text-sm">Funding Ask</div>
						<div className="text-lg font-bold text-lime-600">
							{formatCurrency(deal.fundingAsk)}
						</div>
					</div>
					<div className="text-right">
						<div className="text-sm">Proposed</div>
						<div className="text-lg font-bold text-blue-600">
							{formatCurrency(totalProposed)}
						</div>
					</div>
				</div>

				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="flex -space-x-2">
							{/* {deal.interestedInvestors.slice(0, 3).map((investor, idx) => (
								<Image
									key={idx}
									src={investor.investor.profilePicture || "/placeholder.svg"}
									alt={investor.investor.firstName}
									width={24}
									height={24}
									className="rounded-full border-2 border-white"
								/>
							))} */}
						</div>
						<span className="text-sm">
							{deal.interestedInvestors.length} interested
						</span>
					</div>
					<div className="flex gap-2">
						<Button
							variant="default"
							className="bg-[var(--background-tertiary)] hover:bg-[var(--background-primary)] cursor-pointer"
						>
							Show Interest
						</Button>
						<Link href={`/investor/live-deals/${deal._id}`}>
							<Button
								size="sm"
								className="bg-lime-500 hover:bg-lime-600 cursor-pointer"
							>
								View Details
							</Button>
						</Link>
					</div>
				</div>
			</Card>
		</motion.div>
	);
};

export default DealCard;
