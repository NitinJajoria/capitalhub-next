"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

export default function FundingAllocation({ fundingProportion }) {
	if (!fundingProportion || fundingProportion.length === 0) {
		return null;
	}

	return (
		<Card className="bg-[var(--background-primary)] border-white/20">
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<DollarSign className="w-5 h-5 text-lime-500" />
					Funding Allocation
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="space-y-4">
					{fundingProportion.map((item, index) => (
						<div key={index} className="flex items-center justify-between">
							<span className="font-medium">{item.name}</span>
							<div className="flex items-center gap-3">
								<div className="w-32 bg-gray-200 rounded-full h-3 overflow-hidden">
									<div
										className="bg-gradient-to-r from-lime-400 to-lime-600 h-3 rounded-full transition-all duration-500"
										style={{ width: `${item.percentage}%` }}
									/>
								</div>
								<span className="text-sm font-medium w-12 text-right text-lime-600">
									{item.percentage}%
								</span>
							</div>
						</div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
