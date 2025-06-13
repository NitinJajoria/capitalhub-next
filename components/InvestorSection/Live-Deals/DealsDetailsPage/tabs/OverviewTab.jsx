"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import FundingAllocation from "../FundingAllocation";
import PitchRecording from "../PitchRecording";

export default function OverviewTab({ deal }) {
	return (
		<div className="space-y-6">
			<FundingAllocation fundingProportion={deal.fundingProportion} />

			{deal.productImages && deal.productImages.length > 0 && (
				<Card className="bg-[var(--background-primary)] border-white/20">
					<CardHeader>
						<CardTitle>Product Showcase</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="mb-4">{deal.productDescription}</p>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							{deal.productImages.map((image, index) => (
								<div
									key={index}
									className="relative group overflow-hidden rounded-lg"
								>
									<Image
										src={image || "/placeholder.svg"}
										alt={`Product ${index + 1}`}
										width={300}
										height={200}
										className="object-cover w-full h-48 group-hover:scale-105 transition-transform duration-300"
									/>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			)}

			{deal.pitchRecordings && deal.pitchRecordings.length > 0 && (
				<PitchRecording
					recording={deal.pitchRecordings[0]}
					founder={deal.startupId.founderId}
				/>
			)}
		</div>
	);
}
