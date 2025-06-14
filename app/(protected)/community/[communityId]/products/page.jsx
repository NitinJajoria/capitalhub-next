"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import CommunityProducts from "@/components/CommunityDetailsPage/CommunityProducts.jsx";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";

export default function CommunityProductsPage() {
	const params = useParams();
	const [community, setCommunity] = useState(null);
	const [loading, setLoading] = useState(true);
	const [currentUser, setCurrentUser] = useState(null);

	const communityId = params.communityId;

	useEffect(() => {
		// Simulate API call to fetch community data
		const fetchCommunity = async () => {
			try {
				// In a real app, this would be an API call
				setTimeout(() => {
					setCommunity({
						_id: communityId,
						name: "Hustler's Club | Founders",
						description:
							"An invite only Community of hustlers across India who are building the future.",
						image: "/placeholder.svg?height=100&width=100",
						members: Array(49).fill({}),
						postsCount: 15,
						adminId: {
							_id: "admin1",
							firstName: "Pramod",
							lastName: "Badiger",
							userName: "pramod-badiger",
						},
						whatsapp_group_link: "https://chat.whatsapp.com/example",
						isOpen: true,
						subscription: "free",
					});

					setCurrentUser({
						_id: "user1",
						firstName: "John",
						lastName: "Doe",
						profilePicture: "/placeholder.svg?height=40&width=40",
						designation: "Founder",
					});

					setLoading(false);
				}, 1000);
			} catch (error) {
				console.error("Error fetching community:", error);
				toast.error("Failed to community data.");
				setLoading(false);
			}
		};

		fetchCommunity();
	}, [communityId, toast]);

	if (loading) {
		return (
			<div className="min-h-[50vh] flex items-center justify-center">
				<LoadingSpinner size="large" />
			</div>
		);
	}

	if (!community) {
		return (
			<div className="min-h-[50vh] flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold mb-2">Community not found</h1>
					<p className="text-gray-400">
						The community you're looking for doesn't exist.
					</p>
				</div>
			</div>
		);
	}

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			<CommunityProducts community={community} currentUser={currentUser} />
		</motion.div>
	);
}
