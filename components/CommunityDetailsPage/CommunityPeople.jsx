"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Dummy data for members
const dummyMembers = [
	{
		id: "1",
		name: "Aman Dwivedi",
		role: "Team Lead",
		company: "Capital Hub",
		location: "Kanpur",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
		joinedDate: "2023-10-15",
		isAdmin: false,
	},
	{
		id: "2",
		name: "Nitin Kumar",
		role: "Full Stack Developer",
		company: "Capital Hub",
		location: "Delhi",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
		joinedDate: "2023-09-20",
		isAdmin: false,
	},
	{
		id: "3",
		name: "Dhairya Jain",
		role: "Full Stack Developer",
		company: "Capital Hub",
		location: "Delhi",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
		joinedDate: "2023-09-20",
		isAdmin: false,
	},
	{
		id: "4",
		name: "Utpal Doshi",
		role: "Founder & CEO",
		company: "Ignition Capital Advisors",
		location: "Mumbai",
		avatar:
			"https://s3.ap-south-1.amazonaws.com/assets.ynos.in/investor-profile-photos/I_903649.jpg",
		joinedDate: "2023-09-20",
		isAdmin: false,
	},
];

export default function CommunityPeople() {
	const [searchQuery, setSearchQuery] = useState("");
	const [members] = useState(dummyMembers);

	const filteredMembers = members.filter(
		(member) =>
			member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			member.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
			member.role.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const getMembershipDuration = (joinedDate) => {
		const months = Math.floor(
			(new Date() - new Date(joinedDate)) / (1000 * 60 * 60 * 24 * 30)
		);

		if (months < 1) return "Less than a month";
		if (months === 1) return "1 month";
		if (months < 12) return `${months} months`;

		const years = Math.floor(months / 12);
		if (years === 1) return "1 year";
		return `${years} years`;
	};

	return (
		<div className="space-y-6">
			{/* Search */}
			<div className="relative">
				<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
				<Input
					placeholder="Search members..."
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className="pl-10 bg-[#11131a] border-[#11131a]/20 focus-visible:ring-1 focus-visible:ring-purple-500"
				/>
			</div>

			{/* Members Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
				{filteredMembers.map((member, index) => (
					<motion.div
						key={member.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.1 }}
					>
						<Card className="bg-[#11131a] border-[#11131a]/20 cursor-pointer hover:border-purple-500 transition-colors">
							<CardContent className="p-4">
								<div className="flex flex-col items-center text-center space-y-3">
									<div className="relative">
										<Avatar className="h-20 w-20">
											<AvatarImage src={member.avatar || "/placeholder.svg"} />
											<AvatarFallback>
												{member.name
													.split(" ")
													.map((n) => n[0])
													.join("")}
											</AvatarFallback>
										</Avatar>
										{member.isAdmin && (
											<div className="absolute -top-1 -right-1 bg-yellow-500 rounded-full p-1">
												<svg
													width="10"
													height="10"
													viewBox="0 0 24 24"
													fill="none"
													xmlns="http://www.w3.org/2000/svg"
												>
													<path
														d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
														fill="currentColor"
													/>
												</svg>
											</div>
										)}
									</div>

									<div className="space-y-1">
										<h3 className="font-semibold text-sm">{member.name}</h3>
										<p className="text-xs text-gray-400">{member.role}</p>
										<p className="text-xs text-gray-400">{member.company}</p>
										<p className="text-xs text-gray-400">{member.location}</p>
									</div>

									<div className="flex items-center gap-1 text-xs text-gray-400">
										<Calendar className="h-3 w-3" />
										<span>
											Member for {getMembershipDuration(member.joinedDate)}
										</span>
									</div>

									{member.isAdmin && (
										<Badge
											variant="secondary"
											className="text-xs bg-gray-800 text-gray-300"
										>
											Admin
										</Badge>
									)}
								</div>
							</CardContent>
						</Card>
					</motion.div>
				))}
			</div>

			{filteredMembers.length === 0 && (
				<div className="text-center py-12">
					<p className="text-gray-400">
						No members found matching your search.
					</p>
				</div>
			)}
		</div>
	);
}
