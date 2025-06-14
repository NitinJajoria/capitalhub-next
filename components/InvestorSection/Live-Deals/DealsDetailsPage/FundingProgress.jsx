"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function FundingProgress({ deal }) {
	const formatCurrency = (amount) => {
		const value = Number.parseInt(amount);
		if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
		if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
		return `₹${value.toLocaleString()}`;
	};

	const fundingProgress = deal
		? (Number.parseInt(deal.currentFunding) /
				Number.parseInt(deal.fundingAsk)) *
		  100
		: 0;

	const totalProposed = deal.interestedInvestors.reduce(
		(sum, inv) => sum + inv.proposedInvestment,
		0
	);

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.1 }}
		>
			<Card className="p-6 bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
					<div className="text-center bg-[var(--background-secondary)] p-4 rounded-lg">
						<div className="text-sm">Funding Ask</div>
						<div className="text-2xl font-bold text-lime-600">
							{formatCurrency(deal.fundingAsk)}
						</div>
					</div>

					<div className="text-center bg-[var(--background-secondary)] p-4 rounded-lg">
						<div className="text-sm">Current Funding</div>
						<div className="text-2xl font-bold text-blue-600">
							{formatCurrency(deal.currentFunding)}
						</div>
					</div>

					<div className="text-center bg-[var(--background-secondary)] p-4 rounded-lg">
						<div className="text-sm">Proposed</div>
						<div className="text-2xl font-bold text-purple-600">
							{formatCurrency(totalProposed)}
						</div>
					</div>

					<div className="text-center bg-[var(--background-secondary)] p-4 rounded-lg">
						<div className="text-sm">Progress</div>
						<div className="text-2xl font-bold text-gray-900">
							{fundingProgress.toFixed(1)}%
						</div>
						{/* <Progress value={fundingProgress} className="h-3 text-white" /> */}
					</div>
				</div>
			</Card>
		</motion.div>
	);
}
