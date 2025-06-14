"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import CommunityAbout from "@/components/CommunityDetailsPage/CommunityAbout.jsx";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";

export default function CommunityAboutPage() {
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
						image:
							"https://res.cloudinary.com/drjt9guif/image/upload/v1740132043/TheCapitalHub/posts/images/wkjwvp1uss62bx9n1tot.webp",
						banner_image:
							"https://res.cloudinary.com/drjt9guif/image/upload/v1740132045/TheCapitalHub/posts/images/zusaa8d4x8mqoc5jprqi.webp",
						members: Array(49).fill({}),
						postsCount: 15,
						adminId: {
							_id: "admin1",
							firstName: "Pramod",
							lastName: "Badiger",
							userName: "pramod-badiger",
							profilePicture:
								"https://res.cloudinary.com/drjt9guif/image/upload/v1720428026/TheCapitalHub/startUps/logos/siorj2zc1q2ayvuwz7zw.webp",
							company: "Capital Hub",
							designation: "Founder & CEO",
							location: "Bengaluru",
							linkedin: "https://linkedin.com/in/pramodbadiger",
							bio: "A seasoned founder, brings extensive experience within the startup ecosystem. Having built and scaled ventures, he understands the challenges founders face and is dedicated to supporting innovative startups. As an active investor, Pramod has a keen eye for spotting high-potential opportunities and helping startups secure the right partnerships for growth.",
						},
						about:
							"An invite only Community of hustlers across India who are building the future.\n\nWe need more innovators, Entrepreneurs and Investor's under the same roof. To learn, build and scale with like minded crowd.\n\nAn initiative by Capital HUB. A Networking platform built for startups and angel investors across India in\n\nJoin and be a part of an amazing tribe\n\nPitch your idea and get a chance to raise funds. 📧: investments@thecapitalhub.in",
						terms_and_conditions: [
							"No Spamming of course, but apart from that no limitations to this group.",
							"Promote the life out of your startup",
							"Find relevant connection to help build your startup, could be an investor, cofounder or a team member",
						],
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
				toast.error("Failed to load community data");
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
			<CommunityAbout community={community} currentUser={currentUser} />
		</motion.div>
	);
}
