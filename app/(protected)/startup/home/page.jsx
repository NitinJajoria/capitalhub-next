"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import HustlersClubBanner from "@/public/Images/HomeFeed/HustlersClubBanner.svg";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";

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

// Dummy data for testing
import { serverData } from "@/constants/FeedPostCard.js";

// Loading fallback
const LoadingFallback = () => (
	<div className="w-full h-40 rounded-lg bg-card animate-pulse"></div>
);

export default function HomePage() {
	const pageTheme = "startup";
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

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

	// Example post data
	// const examplePost = {
	// 	id: "1",
	// 	author: "Dumble Door",
	// 	verified: true,
	// 	location: null,
	// 	position: "Just Say 'Let's Start' - and the magic begins...",
	// 	timeAgo: "2 days ago",
	// 	content: {
	// 		title:
	// 			"Exploring Portugal: 5 Irresistible Reasons to Dive into This Booming Market",
	// 		text: "In the world of startups, I always felt right at home. My design journey kicked off at a tiny startup, and since then, I've been part of various companies. Most of my experiences have been with small teams of dedicated individuals eager to experiment, innovate rapidly, and embrace failure.",
	// 	},
	// 	images: [DummyImg],
	// 	likesCount: 2000,
	// 	commentsCount: 23,
	// 	isLiked: false,
	// 	isBookmarked: false,
	// 	comments: [
	// 		{
	// 			id: "c1",
	// 			author: {
	// 				name: "Nitin Kumar",
	// 				position: "Full Stack Developer Intern, Capital Hub",
	// 				profileImage: "/placeholder.svg?height=40&width=40",
	// 			},
	// 			text: "Sound exciting....",
	// 			createdAt: new Date(Date.now() - 37000).toISOString(),
	// 			likes: 0,
	// 		},
	// 	],
	// };

	// const examplePost1 = {
	// 	id: "4",
	// 	author: "Dumble Door",
	// 	verified: true,
	// 	location: null,
	// 	position: "Just Say 'Let's Start' - and the magic begins...",
	// 	timeAgo: "2 days ago",
	// 	content: {
	// 		text: "<p>📊 Readiness Assessment Updates: 🎯 Startup Readiness Update: Level: 5/5 Status: Excellent readiness level. Well prepared for growth and scaling. 🎯 Team Readiness Update: Level: 5/5 Status: Excellent readiness level. Well prepared for growth and scaling. 🎯 Business Readiness Update: Level: 5/5 Status: Excellent readiness level. Well prepared for growth and scaling.</p>",
	// 	},
	// 	tractionUpdate: {
	// 		allUsers: 0,
	// 		update: [],
	// 	},
	// 	readinessUpdate: {
	// 		startup: {
	// 			clearProblemStatement: "Test",
	// 			minimumViableProduct: "Test",
	// 			definedTargetMarket: "Test",
	// 			marketResearchValidation: "Test",
	// 			clearRevenueModel: "Test",
	// 			readinessLevel: 5,
	// 			readinessDescription:
	// 				"Excellent readiness level. Well prepared for growth and scaling.",
	// 			readinessDate: "2025-05-30T05:44:17.474Z",
	// 		},
	// 		team: {
	// 			completeFoundingTeam: "Yes",
	// 			relevantIndustryExperience: "Yes",
	// 			definedRolesResponsibilities: "Yes",
	// 			advisorsAndMentors: "Yes",
	// 			hiringAndScalingPlan: "Yes",
	// 			readinessLevel: 5,
	// 			readinessDescription:
	// 				"Excellent readiness level. Well prepared for growth and scaling.",
	// 			readinessDate: "2025-05-30T05:45:09.709Z",
	// 		},
	// 		business: {
	// 			detailedBusinessPlan: "Yes",
	// 			keyMetricsForSuccess: "Yes",
	// 			financialProjections: "Yes",
	// 			keyPartnershipsResources: "Yes",
	// 			clearCompetitiveAdvantage: "Yes",
	// 			readinessLevel: 5,
	// 			readinessDescription:
	// 				"Excellent readiness level. Well prepared for growth and scaling.",
	// 			readinessDate: "2025-05-30T05:45:54.790Z",
	// 		},
	// 		type: "all",
	// 	},
	// 	// images: [DummyImg],
	// 	likesCount: 2000,
	// 	commentsCount: 23,
	// 	isLiked: false,
	// 	isBookmarked: false,
	// 	comments: [
	// 		{
	// 			id: "c1",
	// 			author: {
	// 				name: "Nitin Kumar",
	// 				position: "Full Stack Developer Intern, Capital Hub",
	// 				profileImage: "/placeholder.svg?height=40&width=40",
	// 			},
	// 			text: "Sound exciting....",
	// 			createdAt: new Date(Date.now() - 37000).toISOString(),
	// 			likes: 0,
	// 		},
	// 	],
	// };

	// const examplePollPost = {
	// 	id: "2",
	// 	author: "Dumble Door",
	// 	verified: true,
	// 	location: null,
	// 	position: "Just Say 'Let's Start' - and the magic begins...",
	// 	timeAgo: "2 days ago",
	// 	content: {
	// 		title: "What are the best places for work location?",
	// 	},
	// 	poll: {
	// 		question: "What are the best places for work location?",
	// 		options: [
	// 			{ id: 1, text: "Kodaikanal", votes: 54 },
	// 			{ id: 2, text: "Ooty", votes: 6 },
	// 			{ id: 3, text: "Munnar", votes: 40 },
	// 		],
	// 		userVote: null,
	// 	},
	// 	likesCount: 200,
	// 	commentsCount: 23,
	// 	isLiked: false,
	// 	isBookmarked: false,
	// 	comments: [],
	// };

	// const exampleMultiImagePost = {
	// 	id: "3",
	// 	author: "Dumble Door",
	// 	verified: true,
	// 	location: "Portugal",
	// 	position: "Founder & CEO at Capital Hub", //"Just Say 'Let's Start' - and the magic begins..."
	// 	timeAgo: "3 days ago",
	// 	content: {
	// 		title: "Some beautiful places I visited in Portugal",
	// 		text: "Here are some amazing places I discovered during my trip to Portugal. The architecture, food, and people were incredible!",
	// 	},
	// 	images: [
	// 		"https://res.cloudinary.com/drjt9guif/image/upload/v1737451385/TheCapitalHub/posts/images/v1ggztao2nkq6te75ots.webp",
	// 		"https://res.cloudinary.com/drjt9guif/image/upload/v1735435923/TheCapitalHub/posts/images/teoducaqqfbc0c32zcu9.webp",
	// 		"https://res.cloudinary.com/drjt9guif/image/upload/v1735383319/TheCapitalHub/posts/images/ldwpmihxd1a3vy3xfjg0.webp",
	// 		"https://res.cloudinary.com/drjt9guif/image/upload/v1735105501/TheCapitalHub/posts/images/t8hnm7khjc9w6t5sn5nx.webp",
	// 	],
	// 	likesCount: 350,
	// 	commentsCount: 42,
	// 	isLiked: true,
	// 	isBookmarked: false,
	// 	comments: [],
	// };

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
				pageTheme === "startup" ? "startup-theme" : "investor-theme"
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
							className={`relative rounded-lg bg-gradient-to-r from-black to-${themeColor}-900 overflow-hidden`}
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

						{/* Feed Posts */}
						{/* <Suspense fallback={<LoadingFallback />}>
							<AnimatePresence>
								<PostCard
									pageTheme={pageTheme}
									post={exampleMultiImagePost}
									currentUser={dummyUser}
									onLike={handleLike}
									onBookmark={handleBookmark}
									onShare={handleShare}
									onComment={handleComment}
								/>
							</AnimatePresence>
						</Suspense>

						<Suspense fallback={<LoadingFallback />}>
							<AnimatePresence>
								<PostCard
									pageTheme={pageTheme}
									post={examplePollPost}
									currentUser={dummyUser}
									onLike={handleLike}
									onBookmark={handleBookmark}
									onShare={handleShare}
									onComment={handleComment}
								/>
							</AnimatePresence>
						</Suspense>

						<Suspense fallback={<LoadingFallback />}>
							<AnimatePresence>
								<PostCard
									pageTheme={pageTheme}
									post={examplePost}
									currentUser={dummyUser}
									onLike={handleLike}
									onBookmark={handleBookmark}
									onShare={handleShare}
									onComment={handleComment}
								/>
							</AnimatePresence>
						</Suspense>

						<Suspense fallback={<LoadingFallback />}>
							<AnimatePresence>
								<PostCard
									pageTheme={pageTheme}
									post={examplePost1}
									currentUser={dummyUser}
									onLike={handleLike}
									onBookmark={handleBookmark}
									onShare={handleShare}
									onComment={handleComment}
								/>
							</AnimatePresence>
						</Suspense> */}

						{/* Feed Posts from Server */}
						{posts.map((serverPost) => (
							<Suspense key={serverPost._id} fallback={<LoadingFallback />}>
								<AnimatePresence>
									<PostCard
										pageTheme={pageTheme}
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
							<StartupCorner pageTheme={pageTheme} />
						</Suspense>

						{/* Communities Corner */}
						<Suspense fallback={<LoadingFallback />}>
							<CommunitiesCorner pageTheme={pageTheme} />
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
							<ProfileCard pageTheme={pageTheme} />
						</Suspense>

						{/* Stats Card */}
						<Suspense fallback={<LoadingFallback />}>
							<StatsDisplay pageTheme={pageTheme} />
						</Suspense>

						{/* Top Voice Card */}
						<Suspense fallback={<LoadingFallback />}>
							<TopVoiceCard pageTheme={pageTheme} />
						</Suspense>

						{/* Milestone Card */}
						<Suspense fallback={<LoadingFallback />}>
							<MilestoneCard pageTheme={pageTheme} />
						</Suspense>

						{/* Recommendation Card */}
						<Suspense fallback={<LoadingFallback />}>
							<RecommendationCard pageTheme={pageTheme} />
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
