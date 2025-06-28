"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import HustlersClubBanner from "@/public/Images/HomeFeed/HustlersClubBanner.svg";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Lazy loaded components for code splitting
const PostCard = lazy(() => import("@/components/Shared/HomePage/PostCard"));
const StartupCorner = lazy(() =>
	import("@/components/Shared/HomePage/StartupCorner")
);
const CommunitiesCorner = lazy(() =>
	import("@/components/Shared/HomePage/CommunitiesCorner")
);
const NewsCard = lazy(() => import("@/components/Shared/HomePage/NewsCard"));
const ProfileCard = lazy(() =>
	import("@/components/Shared/HomePage/ProfileCard")
);
const TopVoiceCard = lazy(() =>
	import("@/components/Shared/HomePage/TopVoiceCard")
);
const MilestoneCard = lazy(() =>
	import("@/components/Shared/HomePage/MilestoneCard")
);
const RecommendationCard = lazy(() =>
	import("@/components/Shared/HomePage/RecommendationCard")
);
const CreatePostPopup = lazy(() =>
	import("@/components/Shared/HomePage/CreatePostPopup/CreatePostPopup")
);
const StatsDisplay = lazy(() =>
	import("@/components/Shared/HomePage/StatsDisplay")
);
const CtaBanner = lazy(() => import("@/components/Shared/HomePage/CtaBanner"));
const StartupSpotlight = lazy(() =>
	import("@/components/Shared/HomePage/StartupSpotlight")
);
import { useUserDetails } from "@/hooks/useUserDetails.js";
// Dummy data for testing
import { serverData } from "@/constants/FeedPostCard.js";

// Loading fallback
const LoadingFallback = () => (
	<div className="w-full h-40 rounded-lg bg-card animate-pulse"></div>
);

export default function HomePage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const { fullName, isAuthenticated } = useUserDetails();

	const [showCreatePostPopup, setShowCreatePostPopup] = useState(false);
	const [posts, setPosts] = useState([]);

	const dummyUser = {
		firstName: "Nitin",
		lastName: "Kumar",
		profilePicture: Avatar1,
	};

	useEffect(() => {
		// Set the server data as posts
		setPosts(serverData.data);
	}, []);

	const handleLike = (postId, isLiked) => {
		console.log(`Post ${postId} ${isLiked ? "liked" : "unliked"}`);
	};

	const handleBookmark = (postId, isBookmarked) => {
		console.log(`Post ${postId} ${isBookmarked ? "saved" : "unsaved"}`);
	};

	const handleComment = (postId, commentText) => {
		console.log(`New comment on post ${postId}: ${commentText}`);
		return Promise.resolve(); // Simulate API call
	};

	const handleShare = (postId) => {
		console.log(`Sharing post ${postId}`);
	};

	return (
		<div
			className={`min-h-screen bg-background text-foreground ${
				currentSection === "startup" ? "startup-theme" : "investor-theme"
			}`}
		>
			<div className="container mx-auto px-6 py-6">
				{/* Main Content */}
				<div className="flex flex-col lg:flex-row gap-4">
					{/* Feed Section (70%) */}
					<motion.div
						className="w-full lg:w-[70%] max-w-[800px] mx-auto space-y-6"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						{/* Hustlers Club Banner */}
						<motion.div
							className={`relative rounded-lg bg-gradient-to-r from-black to-${highlightColor}-900 overflow-hidden`}
							whileHover={{ scale: 1.01 }}
							whileTap={{ scale: 0.97 }}
							transition={{ duration: 0.2, ease: "easeInOut" }}
						>
							<Image
								src={HustlersClubBanner}
								alt="Hustlers Club Banner"
								className="w-full h-full object-cover cursor-pointer"
							/>
						</motion.div>

						{/* CTA Banner */}
						<CtaBanner />

						{/* Post Creation */}
						<div
							onClick={() => setShowCreatePostPopup(true)}
							className="bg-[var(--background-primary)] rounded-xl p-4 flex items-center gap-3 cursor-pointer"
						>
							<div className="w-10 h-10 rounded-full overflow-hidden">
								<Avatar className="border-2 border-none w-10 h-10">
									<AvatarImage src={Avatar1.src} />
									<AvatarFallback>User Avatar</AvatarFallback>
								</Avatar>
							</div>
							<div className="bg-[var(--background-secondary)] border border-[#cacaca33] flex-1 rounded-full px-4 py-2">
								Write a post...
							</div>
						</div>

						{/* Feed Posts from Server */}
						{posts.map((serverPost) => (
							<Suspense key={serverPost._id} fallback={<LoadingFallback />}>
								<AnimatePresence>
									<PostCard
										pageTheme={currentSection}
										post={serverPost} // Pass the raw server data
										currentUser={dummyUser}
										onLike={handleLike}
										onBookmark={handleBookmark}
										onShare={handleShare}
										onComment={handleComment}
									/>
								</AnimatePresence>
							</Suspense>
						))}

						<Suspense fallback={<LoadingFallback />}>
							<StartupSpotlight />
						</Suspense>

						{/* Startup Corner */}
						<Suspense fallback={<LoadingFallback />}>
							<StartupCorner pageTheme={currentSection} />
						</Suspense>

						{/* Communities Corner */}
						<Suspense fallback={<LoadingFallback />}>
							<CommunitiesCorner pageTheme={currentSection} />
						</Suspense>

						<Suspense fallback={<LoadingFallback />}>
							<NewsCard />
						</Suspense>
					</motion.div>

					{/* Utility Section (30%) */}
					<motion.div
						className="w-full lg:w-[30%] max-w-[400px] mx-auto space-y-6"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						{/* Profile Card */}
						<Suspense fallback={<LoadingFallback />}>
							<ProfileCard pageTheme={currentSection} />
						</Suspense>

						{/* Stats Card */}
						<Suspense fallback={<LoadingFallback />}>
							<StatsDisplay pageTheme={currentSection} />
						</Suspense>

						{/* Top Voice Card */}
						<Suspense fallback={<LoadingFallback />}>
							<TopVoiceCard pageTheme={currentSection} />
						</Suspense>

						{/* Milestone Card */}
						<Suspense fallback={<LoadingFallback />}>
							<MilestoneCard pageTheme={currentSection} />
						</Suspense>

						{/* Recommendation Card */}
						<Suspense fallback={<LoadingFallback />}>
							<RecommendationCard pageTheme={currentSection} />
						</Suspense>
					</motion.div>
				</div>
			</div>

			{showCreatePostPopup && (
				<CreatePostPopup
					user={dummyUser}
					isOpen={showCreatePostPopup}
					onClose={() => setShowCreatePostPopup(false)}
					onSubmit={(data) => {
						setShowCreatePostPopup(false);
						console.log("Submitted", data);
					}}
				/>
			)}
		</div>
	);
}
