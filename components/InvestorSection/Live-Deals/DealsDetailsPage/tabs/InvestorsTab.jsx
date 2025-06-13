"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";
import Image from "next/image";

export default function InvestorsTab({ investors }) {
	const formatCurrency = (amount) => {
		const value = Number.parseInt(amount);
		if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
		if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
		return `₹${value.toLocaleString()}`;
	};

	return (
		<Card className="bg-[var(--background-primary)] border-white/20">
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<Users className="w-5 h-5 text-lime-500" />
					Interested Investors ({investors.length})
				</CardTitle>
			</CardHeader>
			<CardContent>
				{investors.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						{investors.map((investor, index) => (
							<div
								key={index}
								className="flex items-center gap-4 p-4 bg-[var(--background-secondary)] rounded-lg hover:shadow-md transition-shadow"
							>
								<Image
									src={investor.investor.profilePicture || "/placeholder.svg"}
									alt={investor.investor.firstName}
									width={50}
									height={50}
									className="w-12 h-12 object-cover rounded-full border-2 border-lime-200"
								/>
								<div className="flex-1">
									<h4 className="font-semibold">
										{investor.investor.firstName} {investor.investor.lastName}
									</h4>
									<p className="text-sm">{investor.investor.designation}</p>
									<p className="text-sm font-medium text-lime-600 mt-1">
										Proposed: {formatCurrency(investor.proposedInvestment)}
									</p>
								</div>
							</div>
						))}
					</div>
				) : (
					<div className="text-center py-8 text-gray-500">
						<Users className="w-12 h-12 mx-auto mb-2 text-gray-300" />
						<p>No investors have shown interest yet</p>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
