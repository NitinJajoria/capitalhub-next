"use client";

import { useState } from "react";
import { Users, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default function CommunitiesSection({
	communities,
	isPrivate,
	theme,
	id,
}) {
	const [joiningCommunityId, setJoiningCommunityId] = useState(null);

	// Filter communities based on profile type
	const filteredCommunities = communities.filter((community) =>
		isPrivate ? true : community.isPublic !== false
	);

	if (filteredCommunities.length === 0) return null;

	const handleJoinCommunity = (e, communityId) => {
		e.preventDefault();
		setJoiningCommunityId(communityId);

		// Simulate joining
		setTimeout(() => {
			setJoiningCommunityId(null);
			// In a real app, you would make an API call here
		}, 1500);
	};

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">Communities</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{filteredCommunities.map((community) => (
					<div
						key={community._id || community.id}
						className="bg-[var(--background-tertiary)] hover:translate-x-1 transform rounded-lg overflow-hidden"
					>
						<div className="h-32 bg-muted relative">
							{community.image ? (
								<img
									src={community.image || "/placeholder.svg"}
									alt={community.name}
									className="h-full w-full object-cover"
								/>
							) : (
								<div className="h-full w-full flex items-center justify-center bg-primary/10">
									<Users className="h-10 w-10 text-primary/50" />
								</div>
							)}

							{!community.isOpen && (
								<div className="absolute top-2 right-2">
									<Badge
										variant="outline"
										className="bg-[var(--background-tertiary)] boder border-white/20 backdrop-blur-sm"
									>
										<Lock className="h-3 w-3 mr-1" />
										Closed
									</Badge>
								</div>
							)}
						</div>

						<div className="p-4">
							<h3 className="font-medium">{community.name}</h3>

							<div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
								<span>{community.members?.length || 0} members</span>
								<span>•</span>
								<span>Created {formatDate(community.createdAt)}</span>
							</div>

							{community.about && (
								<p className="text-sm mt-2 line-clamp-2">{community.about}</p>
							)}

							<div className="flex items-center justify-between mt-4">
								<Badge
									variant={
										community.subscription === "free" ? "outline" : "secondary"
									}
									className="bg-[var(--background-secondary)] border border-white/20"
								>
									{community.subscription === "free"
										? "Free to join"
										: `₹${community.amount || "500"} subscription`}
								</Badge>

								<Button
									variant={community.isOpen ? "default" : "outline"}
									size="sm"
									disabled={
										!community.isOpen || joiningCommunityId === community._id
									}
									onClick={(e) => handleJoinCommunity(e, community._id)}
									className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] border border-white/20 cursor-pointer"
								>
									{joiningCommunityId === community._id ? "Joining..." : "Join"}
								</Button>
							</div>

							{/* Private community details - only shown in private profile */}
							{isPrivate && community.privateDetails && (
								<div className="mt-3 bg-muted/30 p-3 rounded-md text-sm">
									<h4 className="text-xs font-medium text-muted-foreground mb-1">
										Private Details
									</h4>
									<p>{community.privateDetails}</p>
								</div>
							)}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
