"use client";

import { useState } from "react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function InvestorCard({
	investor,
	selectable = false,
	selected = false,
	onSelect,
	type,
}) {
	const [isExpanded, setIsExpanded] = useState(false);
	console.log("investor", investor);

	return (
		<div
			className={`border rounded-lg overflow-hidden bg-[var(--background-primary)] mb-6 transition-all ${
				selected
					? type === "investor"
						? "border-lime-500"
						: "border-orange-500"
					: "border-none"
			}`}
		>
			<div className="p-6">
				<div className="flex items-start gap-4">
					{selectable && (
						<Checkbox
							checked={selected}
							onCheckedChange={() => onSelect(investor.id)}
							className={
								selected
									? type === "investor"
										? "border-lime-500 data-[state=checked]:bg-lime-500"
										: "border-orange-500 data-[state=checked]:bg-orange-500"
									: ""
							}
						/>
					)}

					<div className="w-16 h-16 relative rounded-full overflow-hidden flex-shrink-0">
						{/* <Image
							src={investor.avatar || "/placeholder.svg?height=64&width=64"}
							alt={investor.name}
							width={64}
							height={64}
							className="object-cover"
						/> */}
						<Avatar className="w-20 h-20">
							<AvatarImage
								src={
									investor.profilePicture
										? investor.profilePicture
										: "https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp"
								}
								alt={investor.name}
							/>
							<AvatarFallback>{investor.name.charAt(0)}</AvatarFallback>
						</Avatar>
					</div>

					<div className="flex-1">
						<div className="flex justify-between items-start">
							<div>
								<h3 className="text-xl font-bold">{investor.name}</h3>
								<p className="text-gray-400">{investor.location}</p>
								<p className="text-sm text-gray-400">{investor.designation}</p>
							</div>

							<Button
								variant="outline"
								className={`cursor-pointer ${
									type === "investor"
										? "border-lime-500 text-lime-500 hover:bg-lime-500/10"
										: "border-orange-500 text-orange-500 hover:bg-orange-500/10"
								}`}
							>
								Know More
							</Button>
						</div>

						<div className="mt-3">
							<div className="flex items-center text-sm text-gray-400 mb-1">
								<Briefcase className="h-4 w-4 mr-1" />
								{investor.companyName}
							</div>
						</div>
					</div>
				</div>

				{investor.bio && (
					<div className="mt-4">
						<p
							className={`text-gray-300 text-sm ${
								!isExpanded && "line-clamp-2"
							}`}
						>
							{investor.bio}
						</p>
						{investor.bio.length > 150 && (
							<button
								onClick={() => setIsExpanded(!isExpanded)}
								className={`text-sm mt-1 hover:underline cursor-pointer ${
									type === "investor" ? "text-lime-500" : "text-orange-500"
								}`}
							>
								{isExpanded ? "Show less" : "Show more"}
							</button>
						)}
					</div>
				)}

				{investor.startupsInvested && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">Companies Invested</h4>
						<div className="flex flex-wrap gap-2">
							{investor.startupsInvested.map((company, index) => (
								<span
									key={index}
									className="bg-[var(--background-secondary)] text-white px-3 py-1 rounded-full text-sm"
								>
									{company.name}
								</span>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
