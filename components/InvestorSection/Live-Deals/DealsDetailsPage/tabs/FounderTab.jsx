"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function FounderTab({ founder }) {
	return (
		<Card className="bg-[var(--background-primary)] border-white/20">
			<CardHeader>
				<CardTitle className="flex items-center gap-2 text-lg">
					<Users className="w-5 h-5 text-lime-500" />
					About the Founder
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="flex flex-col items-start gap-6">
					<div className="flex gap-4">
						<Image
							src={founder.profilePicture || "/placeholder.svg"}
							alt={founder.firstName}
							width={80}
							height={80}
							className="w-24 h-24 object-cover rounded-full border-2 border-lime-200"
						/>
						<div className="flex flex-col gap-2">
							<h3 className="text-xl font-semibold">
								{founder.firstName} {founder.lastName}
							</h3>
							<p className="mb-0">{founder.designation}</p>

							{founder.linkedin && (
								<Link
									href={founder.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
								>
									<Linkedin className="w-4 h-4" />
									LinkedIn Profile
								</Link>
							)}
						</div>
					</div>
					<div className="bg-[var(--background-secondary)] p-4 rounded-lg">
						<h4 className="text-lg font-medium mb-2">Bio</h4>
						<p className="leading-relaxed">{founder.bio}</p>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
