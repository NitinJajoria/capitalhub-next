"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play } from "lucide-react";
import Image from "next/image";

export default function PitchRecording({ recording, founder }) {
	const [showVideo, setShowVideo] = useState(false);

	return (
		<Card className="bg-[var(--background-primary)] border-white/20">
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<Play className="w-5 h-5 text-lime-500" />
					Pitch Recording
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					className="relative group cursor-pointer mb-4 overflow-hidden rounded-lg"
					onClick={() => setShowVideo(true)}
				>
					<Image
						src={recording.fileUrl || "/placeholder.svg"}
						alt="Pitch Recording"
						width={400}
						height={250}
						className="object-cover w-full h-64"
					/>
					<div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
						<div className="bg-lime-500 rounded-full p-4">
							<Play className="w-8 h-8 text-white" />
						</div>
					</div>
				</div>

				<div className="bg-[var(--background-secondary)] p-4 rounded-lg">
					<div className="flex items-center gap-3 mb-3">
						<Image
							src={founder.profilePicture || "/placeholder.svg"}
							alt={founder.firstName}
							width={40}
							height={40}
							className="w-12 h-12 object-cover rounded-full"
						/>
						<div>
							<h4 className="font-semibold">
								{founder.firstName} {founder.lastName}
							</h4>
							<p className="text-sm">{founder.designation}</p>
						</div>
					</div>
					<h4 className="font-medium mb-2">Founder's Message</h4>
					<p className="">{recording.userMessage}</p>
				</div>
			</CardContent>
		</Card>
	);
}
