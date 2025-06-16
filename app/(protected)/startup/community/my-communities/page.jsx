"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PlusCircle, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import CommunityCard from "@/components/StartupSection/Community/CommunityCard.jsx";
import { CommunityGridSkeleton } from "@/components/StartupSection/Community/SkeletonLoader.jsx";
import LeaveCommunityDialog from "@/components/StartupSection/Community/LeaveCommunityDialog.jsx";

// Dummy data
const dummyCommunities = [
	{
		_id: "1",
		name: "Dhairya's Community",
		size: "Over 500K",
		members: Array(12).fill({}),
		createdAt: "2023-12-10T10:30:00Z",
		adminId: "user123",
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp",
	},
	{
		_id: "2",
		name: "Hustler's Club | Founders",
		size: "100k-200k",
		members: Array(56).fill({}),
		createdAt: "2023-12-15T14:20:00Z",
		adminId: "user456",
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp",
	},
];

export default function MyCommunitiesPage() {
	const router = useRouter();
	const [communities, setCommunities] = useState([]);
	const [loading, setLoading] = useState(true);
	const [leavingCommunity, setLeavingCommunity] = useState(null);
	const [isLeaving, setIsLeaving] = useState(false);

	// Simulate user ID
	const currentUserId = "user123";

	useEffect(() => {
		// Simulate API call
		const fetchCommunities = async () => {
			try {
				// In a real app, this would be an API call
				setTimeout(() => {
					setCommunities(dummyCommunities);
					setLoading(false);
				}, 1500);
			} catch (error) {
				console.error("Error fetching communities:", error);
				toast.error("Failed to fetch communities");
				setLoading(false);
			}
		};

		fetchCommunities();
	}, [toast]);

	const handleCreateCommunity = () => {
		router.push("/startup/community/create");
	};

	const handleLeaveCommunity = (community) => {
		setLeavingCommunity(community);
	};

	const confirmLeaveCommunity = async (reason) => {
		if (!leavingCommunity) return;

		setIsLeaving(true);

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Remove community from state
			setCommunities((prev) =>
				prev.filter((c) => c._id !== leavingCommunity._id)
			);
			toast.success("You have left " + leavingCommunity.name);
		} catch (error) {
			toast.error("Failed to leave community");
		} finally {
			setIsLeaving(false);
			setLeavingCommunity(null);
		}
	};

	const cancelLeaveCommunity = () => {
		setLeavingCommunity(null);
	};

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<motion.h1
					className="text-3xl font-bold"
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.2 }}
				>
					My Communities
				</motion.h1>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.2 }}
				>
					<Button
						onClick={handleCreateCommunity}
						className="bg-orange-500 hover:bg-orange-600 cursor-pointer"
					>
						<PlusCircle className="h-4 w-4 mr-2" />
						Create Community
					</Button>
				</motion.div>
			</div>

			{loading ? (
				<CommunityGridSkeleton count={2} />
			) : communities.length > 0 ? (
				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
					variants={{
						hidden: { opacity: 0 },
						show: {
							opacity: 1,
							transition: {
								staggerChildren: 0.1,
							},
						},
					}}
					initial="hidden"
					animate="show"
				>
					{communities.map((community, index) => (
						<motion.div
							key={community._id}
							variants={{
								hidden: { opacity: 0, y: 20 },
								show: { opacity: 1, y: 0 },
							}}
						>
							<CommunityCard
								community={community}
								isOwner={community.adminId === currentUserId}
								isMember={true}
								onLeave={handleLeaveCommunity}
								showJoinButton={false}
							/>
						</motion.div>
					))}
				</motion.div>
			) : (
				<motion.div
					className="text-center py-12"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.3 }}
				>
					<div className="mx-auto w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-4">
						<Users className="h-12 w-12 text-muted-foreground" />
					</div>
					<h3 className="text-xl font-medium mb-2">No communities yet</h3>
					<p className="text-muted-foreground mb-6">
						You haven't joined any communities yet. Explore communities to find
						ones that interest you.
					</p>
					<Button onClick={() => router.push("/community/explore")}>
						Explore Communities
					</Button>
				</motion.div>
			)}

			{leavingCommunity && (
				<LeaveCommunityDialog
					isOpen={!!leavingCommunity}
					onClose={cancelLeaveCommunity}
					onConfirm={confirmLeaveCommunity}
					communityName={leavingCommunity.name}
					isLeaving={isLeaving}
				/>
			)}
		</div>
	);
}
