"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Share, LogOut, Users, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import toast from "react-hot-toast";
import ShareCommunityDialog from "@/components/StartupSection/Community/ShareCommunityDialog.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

export default function CommunityCard({
	community,
	isOwner = false,
	isMember = false,
	onJoin,
	onLeave,
	showJoinButton = true,
	isJoining = false,
}) {
	const router = useRouter();
	const { currentSection, highlightColor } = useCurrentSection();
	const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);

	const handleCardClick = () => {
		router.push(`/community/${community._id}`);
	};

	const handleShare = (e) => {
		e.stopPropagation();
		setIsShareDialogOpen(true);
	};

	const handleLeave = (e) => {
		e.stopPropagation();
		if (onLeave) {
			onLeave(community);
		}
	};

	const handleJoin = (e) => {
		e.stopPropagation();
		if (onJoin) {
			onJoin(community);
		}
	};

	const formatTimeAgo = (date) => {
		try {
			return formatDistanceToNow(new Date(date), { addSuffix: true });
		} catch (error) {
			return "recently";
		}
	};

	return (
		<>
			<motion.div
				whileHover={{ y: -5 }}
				transition={{ type: "spring", stiffness: 300 }}
			>
				<Card
					className="overflow-hidden cursor-pointer h-full flex flex-col bg-[var(--background-primary)] border-white/20 shadow-sm"
					onClick={handleCardClick}
				>
					<div className="w-32 h-32 mx-auto mt-4 relative">
						{community.image ? (
							<img
								src={community.image || "/placeholder.svg"}
								alt={community.name}
								className="w-full h-full object-cover rounded-full"
							/>
						) : (
							<div className="absolute inset-0 flex items-center justify-center">
								<Avatar className="h-16 w-16">
									<AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
								</Avatar>
							</div>
						)}
					</div>

					<CardContent className="pt-4 flex-grow">
						<div className="flex items-center justify-between mb-2">
							<h3 className="font-semibold text-lg line-clamp-1">
								{community.name}
							</h3>
							{(isOwner || isMember) && (
								<Badge
									variant={isOwner ? "default" : "secondary"}
									className="bg-[var(--background-secondary)]"
								>
									{isOwner ? "Owner" : "Member"}
								</Badge>
							)}
						</div>

						<p className={`text-sm text-${highlightColor}-500 mb-2`}>
							{community.size}
						</p>

						<div className="flex items-center gap-2 text-xs text-muted-foreground">
							<Users className="h-3 w-3" />
							<span>{community.members?.length || 0} members</span>
							<span>•</span>
							<Calendar className="h-3 w-3" />
							<span>Created {formatTimeAgo(community.createdAt)}</span>
						</div>

						{community.subscription === "paid" && (
							<Badge
								variant="default"
								className="mt-2 bg-[var(--background-secondary)]"
							>
								₹{community.amount} subscription
							</Badge>
						)}

						{community.subscription === "free" && (
							<Badge
								variant="default"
								className="mt-2 bg-[var(--background-secondary)]"
							>
								Free to join
							</Badge>
						)}
					</CardContent>

					<CardFooter className="pb-3 flex justify-between">
						<Button
							variant="ghost"
							size="sm"
							onClick={handleShare}
							className={`cursor-pointer bg-${highlightColor}-500 text-white hover:bg-${highlightColor}-600`}
						>
							<Share className="h-4 w-4 mr-1 cursor-pointer" />
							Share
						</Button>

						{isMember && !isOwner ? (
							<Button
								variant="ghost"
								size="sm"
								onClick={handleLeave}
								className={`cursor-pointer bg-${highlightColor}-500 text-white hover:bg-${highlightColor}-600`}
							>
								<LogOut className="h-4 w-4 mr-1" />
								Leave
							</Button>
						) : !isMember && showJoinButton ? (
							<Button
								variant="default"
								size="sm"
								onClick={handleJoin}
								disabled={isJoining}
								className={`cursor-pointer bg-${highlightColor}-500 text-white hover:bg-${highlightColor}-600`}
							>
								{isJoining ? "Joining..." : "Join"}
							</Button>
						) : null}
					</CardFooter>
				</Card>
			</motion.div>

			<ShareCommunityDialog
				isOpen={isShareDialogOpen}
				onClose={() => setIsShareDialogOpen(false)}
				communityId={community._id}
				communityName={community.name}
			/>
		</>
	);
}
