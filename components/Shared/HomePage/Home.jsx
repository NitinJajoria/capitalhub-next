"use client";

import { useState, useEffect, lazy, Suspense, useCallback } from "react";
import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import HustlersClubBanner from "@/public/Images/HomeFeed/HustlersClubBanner.svg";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";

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
const SocialSharePopup = lazy(() =>
	import("@/components/Popup/SocialSharePopup")
);

import {
	useGetPublicPostsQuery,
	useLikeUnlikePostMutation,
	useSavePostMutation,
	useUnsavePostMutation,
} from "@/redux/api/postApi";

import { toast } from "react-hot-toast";

// Loading fallback
const LoadingFallback = () => (
	<div className="w-full h-40 rounded-lg bg-card animate-pulse"></div>
);

// Infinite scroll loading indicator
const InfiniteScrollLoader = () => (
	<div className="flex justify-center items-center py-8">
		<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
		<span className="ml-3 text-muted-foreground">Loading more posts...</span>
	</div>
);

export default function HomePage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const { userId } = useCurrentUserData();

	const [showCreatePostPopup, setShowCreatePostPopup] = useState(false);
	const [allPosts, setAllPosts] = useState([]);
	const [page, setPage] = useState(1);
	const [hasMorePosts, setHasMorePosts] = useState(true);
	const [isLoadingMore, setIsLoadingMore] = useState(false);
	const [showSocialShare, setShowSocialShare] = useState(false);
	const [selectedPostUrl, setSelectedPostUrl] = useState(null);

	// Intersection observer hook for infinite scroll
	const { ref: infiniteScrollRef, inView } = useInView({
		threshold: 0.1,
		triggerOnce: false,
		rootMargin: "100px 0px",
	});

	// RTK Query hooks for fetching data
	const {
		data: postsData,
		error: errorPost,
		isLoading: isLoadingPosts,
		isFetching: isFetchingPosts,
	} = useGetPublicPostsQuery(page, {
		refetchOnFocus: false,
		refetchOnReconnect: false,
	});

	// Effect to handle incoming posts data
	useEffect(() => {
		// console.log(`Received data for page ${page}:`, postsData?.data?.length);

		if (postsData?.data) {
			// If it's the first page, replace all posts
			if (page === 1) {
				setAllPosts(postsData.data);
			} else {
				// For subsequent pages, append new posts
				setAllPosts((prevPosts) => {
					// Filter out any duplicates if the API might return them
					const newPosts = postsData.data.filter(
						(newPost) =>
							!prevPosts.some((prevPost) => prevPost.postId === newPost.postId)
					);
					// console.log(`Adding ${newPosts.length} new posts for page ${page}`);
					return [...prevPosts, ...newPosts];
				});
			}

			// If the data array is empty or less than expected, no more posts
			if (postsData.data.length === 0) {
				setHasMorePosts(false);
			} else {
				setHasMorePosts(true);
			}
			setIsLoadingMore(false);
		}
	}, [postsData, page]);

	// Load more posts function
	const loadMorePosts = useCallback(() => {
		if (!isLoadingMore && hasMorePosts && !isFetchingPosts) {
			// console.log(
			// 	`Loading more posts. Current page: ${page}, Next page: ${page + 1}`
			// );
			setIsLoadingMore(true);
			setPage((prevPage) => {
				const nextPage = prevPage + 1;
				// console.log(`Setting page to: ${nextPage}`);
				return nextPage;
			});
		}
	}, [isLoadingMore, hasMorePosts, isFetchingPosts, page]);

	// Trigger infinite scroll when element is in view
	useEffect(() => {
		if (inView && hasMorePosts && !isLoadingMore && !isFetchingPosts) {
			// console.log("Infinite scroll triggered");
			loadMorePosts();
		}
	}, [inView, hasMorePosts, isLoadingMore, isFetchingPosts, loadMorePosts]);

	// RTK Query mutation hooks
	const [likeUnlikePost, { isLoading: isLikeLoading }] =
		useLikeUnlikePostMutation();

	const [savePost, { isLoading: isSaveLoading }] = useSavePostMutation();

	const [unsavePost, { isLoading: isUnsaveLoading }] = useUnsavePostMutation();

	// Handle post interactions
	const handleLikeUnlike = async (postId) => {
		if (isLikeLoading) return;

		try {
			const result = await likeUnlikePost(postId).unwrap();
			console.log("Like/unlike result:", result.message);

			if (result.status) {
				// console.log(result.status, result.message);
				toast.success(result.message);
			} else {
				// console.log(result.status, result.message);
				toast.error(result.message);
			}

			// Show success toast
			// toast.success(post.isLiked ? "Post unliked!" : "Post liked!", {
			// 	duration: 2000,
			// });
		} catch (error) {
			console.error("Failed to like/unlike post:", error);
			toast.error(error);
			// toast.error("Failed to update like. Please try again.", {
			// 	duration: 3000,
			// });
		}
	};

	const handleSaveUnsave = async (post) => {
		if (isSaveLoading || isUnsaveLoading) return;

		try {
			if (post.isSaved) {
				// Unsave the post
				const result = await unsavePost(post.postId).unwrap();
				if (result.status) {
					toast.success(result.message);
				} else {
					toast.error(result.message);
				}
			} else {
				// Save the post
				const result = await savePost({
					postId: post.postId,
					userId: userId,
					collectionName: "mySavedPosts",
				}).unwrap();

				if (result.status) {
					toast.success(result.message);
				} else {
					toast.error(result.message);
				}
			}
		} catch (error) {
			console.error("Failed to save/unsave post:", error);
			// toast.error("Failed to update saved status. Please try again.", {
			// 	duration: 3000,
			// });
		}
	};

	const handleComment = (postId, commentText) => {
		console.log(`New comment on post ${postId}: ${commentText}`);
		setAllPosts((prevPosts) =>
			prevPosts.map((post) =>
				post.postId === postId
					? { ...post, commentsCount: post.commentsCount + 1 }
					: post
			)
		);
		return Promise.resolve();
	};

	const handleShare = (postId) => {
		console.log(`Sharing post ${postId}`);
		setSelectedPostUrl(`https://thecapitalhub.in/post/${postId}`);
		setShowSocialShare(true);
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

						{/* Feed Posts with Infinite Scroll */}
						{isLoadingPosts && page === 1 ? (
							// Show loading for initial posts
							<div className="space-y-6">
								{[...Array(3)].map((_, index) => (
									<LoadingFallback key={index} />
								))}
							</div>
						) : (
							<>
								{allPosts.map((serverPost, index) => {
									// Determine if this is the 3rd last post to attach the observer
									const isThirdLastPost = index === allPosts.length - 3;

									return (
										<div key={`${serverPost.postId}-${index}`}>
											<Suspense fallback={<LoadingFallback />}>
												<AnimatePresence>
													<PostCard
														pageTheme={currentSection}
														post={serverPost}
														onLike={() => handleLikeUnlike(serverPost.postId)}
														onBookmark={() => handleSaveUnsave(serverPost)}
														onShare={() => handleShare(serverPost.postId)}
														onComment={handleComment}
													/>
												</AnimatePresence>
											</Suspense>

											{/* Attach the infiniteScrollRef to the 3rd last post if there are more posts to load */}
											{isThirdLastPost && hasMorePosts && (
												<div
													ref={infiniteScrollRef}
													className="h-1 w-full"
													aria-hidden="true"
												/>
											)}
										</div>
									);
								})}

								{/* Show loader if more posts are being loaded and there are potentially more */}
								{isLoadingMore && hasMorePosts && (
									<div className="py-4">
										<InfiniteScrollLoader />
									</div>
								)}

								{/* End of posts message if no more posts are available */}
								{/* {!hasMorePosts && allPosts.length > 0 && (
									<div className="text-center py-8">
										<p className="text-muted-foreground">
											You've reached the end of the feed! 🎉
										</p>
									</div>
								)} */}
							</>
						)}

						{/* Error state */}
						{errorPost && (
							<div className="text-center py-8">
								<p className="text-red-500 mb-4">
									Failed to load posts. Please try again.
								</p>
								<button
									onClick={() => {
										setPage(1);
										setAllPosts([]);
										setHasMorePosts(true);
										setIsLoadingMore(false);
									}}
									className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
								>
									Retry
								</button>
							</div>
						)}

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
						className="hidden lg:block lg:w-[30%] max-w-[400px] mx-auto space-y-6"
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
					isOpen={showCreatePostPopup}
					onClose={() => setShowCreatePostPopup(false)}
					onSubmit={(data) => {
						setShowCreatePostPopup(false);
						console.log("Submitted", data);
					}}
				/>
			)}

			{showSocialShare && (
				<SocialSharePopup
					url={selectedPostUrl}
					isOpen={showSocialShare}
					setIsOpen={() => setShowSocialShare(false)}
				/>
			)}
		</div>
	);
}
