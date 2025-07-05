"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

const connections = [
	{
		id: 1,
		name: "Gopi Kadiyala",
		role: "Founder & CEO",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/c_scale,q_67,w_244/v1692957944/TheCapitalHub/users/profilePictures/gopi-kadiyala_h0qllz.webp",
	},
	{
		id: 2,
		name: "Muhamed Shahabas C",
		role: "Full Stack Developer",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1697004889/TheCapitalHub/startUps/logos/sm239ebuq078alstrgia.webp",
	},
	{
		id: 3,
		name: "Aman Dwivedi",
		role: "Team Lead",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
	},
	{
		id: 4,
		name: "Vishal Mishra",
		role: "Full stack Developer",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1748327090/undefined/startUps/logos/jvxsnvefk47udzpmiizw.webp",
	},
];

export default function ConnectionsCard() {
	const { highlightColor } = useCurrentSection();
	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<h2 className="text-xl font-semibold">Recent Connections</h2>
			</CardHeader>
			<CardContent>
				<div className="grid grid-cols-2 gap-4">
					{connections.map((connection, index) => (
						<motion.div
							key={connection.id}
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: index * 0.1 }}
							className="bg-[var(--background-secondary)] rounded-lg p-4 text-center space-y-3"
						>
							<Avatar className="w-16 h-16 mx-auto">
								<AvatarImage src={connection.avatar || "/placeholder.svg"} />
								<AvatarFallback className="bg-[var(--background-tertiary)]">
									{connection.name
										.split(" ")
										.map((n) => n[0])
										.join("")}
								</AvatarFallback>
							</Avatar>
							<div>
								<h4 className="font-semibold text-sm">{connection.name}</h4>
								<p className="text-xs">{connection.role}</p>
							</div>
							<Button
								size="sm"
								className={`w-full bg-${highlightColor}-600 hover:bg-${highlightColor}-700`}
							>
								<MessageCircle className="w-4 h-4 mr-1" />
								Message
							</Button>
						</motion.div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
