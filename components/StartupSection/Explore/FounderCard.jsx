"use client";

import Image from "next/image";
import { MapPin, Calendar, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FounderCard({ founder, type }) {
	return (
		<div className="border-none rounded-lg overflow-hidden bg-[var(--background-primary)] mb-6">
			<div className="p-6">
				<div className="flex items-start gap-4">
					<div className="w-20 h-20 relative rounded-full overflow-hidden flex-shrink-0">
						<Image
							src={founder.avatar || "/placeholder.svg?height=80&width=80"}
							alt={founder.name}
							width={80}
							height={80}
							className="object-cover"
						/>
					</div>

					<div className="flex-1">
						<div className="flex justify-between items-start">
							<div>
								<h3 className="text-xl font-bold">{founder.name}</h3>
								<p className="text-gray-400">Founder & CEO</p>
								<p className="text-gray-300">{founder.company}</p>
							</div>

							<Button
								variant="outline"
								className={`cursor-pointer ${
									type === "investor"
										? "border-lime-500 text-lime-500 hover:bg-lime-500/10"
										: "border-orange-500 text-orange-500 hover:bg-orange-500/10"
								}`}
							>
								Connect with the Founder
							</Button>
						</div>

						<div className="flex flex-wrap gap-3 mt-3">
							<div className="flex items-center text-sm text-gray-400">
								<MapPin className="h-4 w-4 mr-1" />
								{founder.location}
							</div>

							<div className="flex items-center text-sm text-gray-400">
								<Calendar className="h-4 w-4 mr-1" />
								Founded in {founder.foundedYear}
							</div>

							<div className="flex items-center text-sm text-gray-400">
								<Building className="h-4 w-4 mr-1" />
								Last funding in {founder.lastFunding || "N/A"}
							</div>
						</div>
					</div>
				</div>

				{founder.bio && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">Bio:</h4>
						<p className="text-gray-300 text-sm">{founder.bio}</p>
					</div>
				)}

				{founder.personalInfo && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">Personal Information:</h4>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div>
								<div className="text-sm text-gray-400">Company Name:</div>
								<div>{founder.personalInfo.companyName}</div>
							</div>
							<div>
								<div className="text-sm text-gray-400">Education:</div>
								<div>
									{founder.personalInfo.education || "Data Not Available"}
								</div>
							</div>
							<div>
								<div className="text-sm text-gray-400">Experience:</div>
								<div>{founder.personalInfo.experience || "0"}</div>
							</div>
						</div>
					</div>
				)}

				{founder.publicLinks && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">Public Links</h4>
						<div className="flex gap-3">
							{founder.publicLinks.website && (
								<a
									href={founder.publicLinks.website}
									target="_blank"
									rel="noopener noreferrer"
									className={`hover:underline cursor-pointer ${
										type === "investor" ? "text-lime-500" : "text-orange-500"
									}`}
								>
									Website
								</a>
							)}
							{founder.publicLinks.linkedin && (
								<a
									href={founder.publicLinks.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									className={`hover:underline cursor-pointer ${
										type === "investor" ? "text-lime-500" : "text-orange-500"
									}`}
								>
									LinkedIn
								</a>
							)}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
