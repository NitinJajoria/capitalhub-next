"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Calendar, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function FounderCard({ founder, type }) {
	const router = useRouter();
	// console.log("founder", founder);
	return (
		<div className="border-none rounded-lg overflow-hidden bg-[var(--background-primary)] mb-6">
			<div className="p-6">
				<div className="flex items-start gap-4">
					<div className="w-20 h-20 relative rounded-full overflow-hidden flex-shrink-0">
						{/* <Image
							src={
								founder.profilePicture
									? founder.profilePicture
									: "https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp"
							}
							alt={founder.name}
							width={80}
							height={80}
							className="object-cover"
						/> */}
						<Avatar className="w-20 h-20">
							<AvatarImage
								src={
									founder.profilePicture
										? founder.profilePicture
										: "https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp"
								}
								alt={founder.name}
							/>
							<AvatarFallback>{founder.name.charAt(0)}</AvatarFallback>
						</Avatar>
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
								onClick={() => {
									if (founder.founderId) {
										router.push(`profile/private/${founder.founderId}`);
									}
								}}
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
								Founded in{" "}
								{founder.startedAtDate ? founder.startedAtDate : "N/A"}
							</div>

							<div className="flex items-center text-sm text-gray-400">
								<Building className="h-4 w-4 mr-1" />
								Last funding in{" "}
								{founder.lastFunding ? founder.lastFunding : "N/A"}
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

				<div className="mt-4">
					<h4 className="font-medium mb-2">Personal Information:</h4>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<div>
							<div className="text-sm text-gray-400">Company Name:</div>
							<div>{founder.company}</div>
						</div>
						<div>
							<div className="text-sm text-gray-400">Education:</div>
							<div>
								{founder.education || "Data Not Available"}
							</div>
						</div>
						<div>
							<div className="text-sm text-gray-400">Experience:</div>
							<div>{founder.experience || "0"}</div>
						</div>
					</div>
				</div>

				{founder.socialLinks && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">Public Links</h4>
						<div className="flex gap-3">
							{founder.socialLinks.map((item, index) => (
								<a
									key={index}
									href={item.link}
									target="_blank"
									rel="noopener noreferrer"
								>
									<img
										key={index}
										src={item.logo}
										alt={item.name}
										width={24}
										height={24}
										className="w-6 h-6"
									/>
								</a>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
