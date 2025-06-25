"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";
import Avatar4 from "@/public/Images/avatars/Avatar4.png";
import Avatar5 from "@/public/Images/avatars/Avatar5.png";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

export default function RecommendationCard() {
	const { currentSection, highlightColor } = useCurrentSection();

	const recommendations = [
		{ name: "Kaveri Badiger", role: "Founder & CEO", avatar: Avatar1 },
		{ name: "Srihari M S", role: "Founder & CEO", avatar: Avatar2 },
		{ name: "Pushkar Singh", role: "Founder & CEO", avatar: Avatar3 },
		{ name: "Hari Krishna A", role: "Founder & CEO", avatar: Avatar4 },
		{ name: "Abhinav P", role: "Founder & CEO", avatar: Avatar5 },
	];

	return (
		<motion.div
			className="border border-[var(--background-tertiary)]  rounded-lg overflow-hidden"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, delay: 0.3 }}
		>
			<div className="p-4">
				<h2 className="text-xl font-bold">Recommendation</h2>
			</div>

			<div className="p-4 bg-[var(--background-tertiary)]">
				<div className="space-y-3">
					{recommendations.map((person, index) => (
						<div
							key={index}
							className="flex items-center justify-between p-2 rounded-lg hover:bg-[var(--background-secondary)] hover:opacity-90 cursor-pointer"
						>
							<div className="flex items-center gap-2">
								<Avatar className="h-12 w-12">
									<AvatarImage src={person.avatar.src} alt={person.name} />
									<AvatarFallback>{person.name.substring(0, 2)}</AvatarFallback>
								</Avatar>
								<div>
									<p className="text-base font-medium">{person.name}</p>
									{person.role && (
										<p className="text-xs text-muted-foreground">
											{person.role}
										</p>
									)}
								</div>
							</div>
							<Button
								variant="outline"
								size="sm"
								className={`rounded-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
							>
								Connect
							</Button>
						</div>
					))}
				</div>
			</div>
		</motion.div>
	);
}
