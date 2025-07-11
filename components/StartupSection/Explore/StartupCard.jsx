"use client";

import Image from "next/image";
import { MapPin, Calendar, TrendingUp, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommanyImg from "@/public/Images/Company.jpg";
import { useRouter } from "next/navigation";

export default function StartupCard({ startup, type }) {
	const router = useRouter();
	return (
		<div className="border-none rounded-lg overflow-hidden bg-[var(--background-primary)] mb-6">
			<div className="p-6">
				<div className="flex items-start gap-4">
					<div className="w-16 h-16 relative rounded-lg overflow-hidden flex-shrink-0">
						<Image
							src={startup.logo ? startup.logo : CommanyImg.src}
							alt={startup.company}
							width={64}
							height={64}
							className="w-full h-full object-cover"
						/>
					</div>

					<div className="flex-1">
						<div className="flex justify-between items-start">
							<div>
								<h3 className="text-xl font-bold">
									{startup.company ? startup.company : "N/A"}
								</h3>
								<p className="text-gray-400">
									{startup.tagline ? startup.tagline : "N/A"}
								</p>
							</div>

							<div className="flex gap-4">
								{type === "investor" && (
									<Button className="cursor-pointer border-none text-black bg-lime-500 hover:bg-lime-600">
										Interested
									</Button>
								)}

								<Button
									variant="outline"
									className={`cursor-pointer ${
										type === "investor"
											? "border-lime-500 text-lime-500 hover:bg-lime-500/10"
											: "border-orange-500 text-orange-500 hover:bg-orange-500/10"
									}`}
									onClick={() => {
										if (startup.founderId) {
											router.push(`profile/private/${startup.founderId}`);
										}
									}}
								>
									Connect with the Founder
								</Button>

								{type === "investor" && (
									<Button
										variant="outline"
										className="cursor-pointer border-lime-500 text-lime-500 hover:bg-lime-500/10"
									>
										Request for Onelink
									</Button>
								)}
							</div>
						</div>

						<div className="flex flex-wrap gap-3 mt-3">
							<div className="flex items-center text-sm text-gray-400">
								<MapPin className="h-4 w-4 mr-1" />
								{startup.location ? startup.location : "N/A"}
							</div>

							<div className="flex items-center text-sm text-gray-400">
								<Calendar className="h-4 w-4 mr-1" />
								Founded in{" "}
								{startup.startedAtDate ? startup.startedAtDate : "N/A"}
							</div>

							<div className="flex items-center text-sm text-gray-400">
								<TrendingUp className="h-4 w-4 mr-1" />
								{startup.stage ? startup.stage : "N/A"}
							</div>

							<div className="flex items-center text-sm text-gray-400">
								<Tag className="h-4 w-4 mr-1" />
								{startup.sector ? startup.sector : "N/A"}
							</div>
						</div>
					</div>
				</div>

				{startup.description && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">About the Company:</h4>
						<p className="text-gray-300 text-sm">
							{startup.description ? startup.description : "N/A"}
						</p>
					</div>
				)}

				{startup.metrics && (
					<div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
						{startup.metrics.map((metric, index) => (
							<div
								key={index}
								className="bg-[var(--background-secondary)] p-4 rounded-lg"
							>
								<div className="text-sm text-gray-400">{metric.label}</div>
								<div className="text-xl font-bold">{metric.value}</div>
							</div>
						))}
					</div>
				)}

				{startup.keyFocus && (
					<div className="mt-4">
						<h4 className="font-medium mb-2">Key Focus:</h4>
						<div className="flex flex-wrap gap-2">
							{startup.keyFocus.map((focus, index) => (
								<span
									key={index}
									className="bg-[var(--background-secondary)] text-white px-3 py-1 rounded-full text-sm"
								>
									{focus ? focus : "N/A"}
								</span>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
