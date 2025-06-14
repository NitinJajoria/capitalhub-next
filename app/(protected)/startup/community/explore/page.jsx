"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import toast from "react-hot-toast";
import CommunityCard from "@/components/StartupSection/Community/CommunityCard.jsx";
import { CommunityGridSkeleton } from "@/components/StartupSection/Community/SkeletonLoader.jsx";
import PaymentDialog from "@/components/StartupSection/Community/PaymentDialog.jsx";

// Dummy data
const dummyCommunities = [
	{
		_id: "1",
		name: "Dhairya's Community",
		size: "Over 500K",
		members: Array(12).fill({}),
		createdAt: "2023-12-10T10:30:00Z",
		adminId: "user789",
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp",
		subscription: "paid",
		amount: 497,
		isOpen: true,
	},
	{
		_id: "2",
		name: "Hustler's Club",
		size: "Less than 100k",
		members: Array(21).fill({}),
		createdAt: "2023-12-15T14:20:00Z",
		adminId: "user456",
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp",
		subscription: "free",
		isOpen: true,
	},
	{
		_id: "3",
		name: "Ignition Capital Advisors",
		size: "Less than 100k",
		members: Array(3).fill({}),
		createdAt: "2023-12-20T09:15:00Z",
		adminId: "user789",
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp",
		subscription: "free",
		isOpen: true,
	},
	{
		_id: "4",
		name: "Hustler's Club | Founders",
		size: "100k-200k",
		members: Array(56).fill({}),
		createdAt: "2023-12-25T16:45:00Z",
		adminId: "user456",
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp",
		subscription: "free",
		isOpen: true,
	},
];

export default function ExploreCommunities() {
	const [communities, setCommunities] = useState([]);
	const [filteredCommunities, setFilteredCommunities] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [joiningCommunityId, setJoiningCommunityId] = useState(null);
	const [selectedCommunity, setSelectedCommunity] = useState(null);
	const [showPaymentDialog, setShowPaymentDialog] = useState(false);

	// Simulate user ID and data
	const currentUserId = "user123";
	const userData = {
		name: "John Doe",
		email: "john@example.com",
		mobile: "1234567890",
	};

	useEffect(() => {
		// Simulate API call
		const fetchCommunities = async () => {
			try {
				// In a real app, this would be an API call
				setTimeout(() => {
					setCommunities(dummyCommunities);
					setFilteredCommunities(dummyCommunities);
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

	useEffect(() => {
		if (searchTerm.trim() === "") {
			setFilteredCommunities(communities);
		} else {
			const filtered = communities.filter((community) =>
				community.name.toLowerCase().includes(searchTerm.toLowerCase())
			);
			setFilteredCommunities(filtered);
		}
	}, [searchTerm, communities]);

	const handleJoinCommunity = (community) => {
		// Check if community is paid
		if (community.subscription === "paid") {
			setSelectedCommunity(community);
			setShowPaymentDialog(true);
			return;
		}

		// For free communities
		joinCommunity(community._id);
	};

	const joinCommunity = async (communityId) => {
		setJoiningCommunityId(communityId);

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));
			toast.success("You have successfully joined the community!");

			// Update communities list to show user as member
			setCommunities((prev) =>
				prev.map((c) =>
					c._id === communityId
						? { ...c, members: [...c.members, { _id: currentUserId }] }
						: c
				)
			);
		} catch (error) {
			toast.error("Failed to join community");
		} finally {
			setJoiningCommunityId(null);
		}
	};

	const handlePaymentSuccess = async (userDetails) => {
		if (!selectedCommunity) return;

		try {
			toast.success(
				"Processing payment! Please wait while we process your payment..."
			);

			// Simulate payment processing
			await new Promise((resolve) => setTimeout(resolve, 1500));

			// Join community after successful payment
			await joinCommunity(selectedCommunity._id);

			setShowPaymentDialog(false);
			setSelectedCommunity(null);
		} catch (error) {
			toast.error("There was an error processing your payment");
		}
	};

	const isMember = (community) => {
		return community.members.some((member) => member._id === currentUserId);
	};

	return (
		<div className="space-y-6">
			<motion.h1
				className="text-3xl font-bold"
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
			>
				Explore Communities
			</motion.h1>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.1 }}
				className="relative"
			>
				<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
				<Input
					placeholder="Search communities by name..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					className="pl-10 bg-[var(--background-primary)] border-white/20 focus-visible:ring-1 focus-visible:ring-orange-500"
				/>
			</motion.div>

			{loading ? (
				<CommunityGridSkeleton count={4} />
			) : filteredCommunities.length > 0 ? (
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
					{filteredCommunities.map((community) => (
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
								isMember={isMember(community)}
								onJoin={handleJoinCommunity}
								isJoining={joiningCommunityId === community._id}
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
					<p className="text-muted-foreground">
						No communities found matching "{searchTerm}"
					</p>
				</motion.div>
			)}

			{showPaymentDialog && selectedCommunity && (
				<PaymentDialog
					isOpen={showPaymentDialog}
					onClose={() => setShowPaymentDialog(false)}
					onProceed={handlePaymentSuccess}
					communityDetails={selectedCommunity}
					user={userData}
				/>
			)}
		</div>
	);
}
