"use client";

import { lazy, Suspense, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import PostCardHeader from "./PostCardComponents/PostCardHeader";
import PostCardFooter from "./PostCardComponents/PostCardFooter";
import PostCardSkeleton from "./PostCardComponents/PostCardSkeleton";
// import CapitalHubLogoCircle from "@/public/Images/CapitalHubLogoCircle.png";
import { transformServerPostToComponentFormat } from "@/constants/FeedPostCard.js";

// Lazy loaded components for code splitting
const PostCardContent = lazy(() =>
	import("./PostCardComponents/PostCardContent")
);
const PostCardComments = lazy(() =>
	import("./PostCardComponents/PostCardComments")
);

export default function PostCard({
	pageTheme = "startup",
	post: serverPost,
	currentUser,
	onLike,
	onBookmark,
	onShare,
	onComment,
}) {
	const post = transformServerPostToComponentFormat(serverPost);
	// console.log("post", post.id, post);

	const [showComments, setShowComments] = useState(false);
	const [liked, setLiked] = useState(post.isLiked || false);
	const [bookmarked, setBookmarked] = useState(post.isBookmarked || false);
	const [likesCount, setLikesCount] = useState(post.likesCount || 0);
	const [commentsCount, setCommentsCount] = useState(post.commentsCount || 0);

	const handleLike = () => {
		const newLikedState = !liked;
		setLiked(newLikedState);
		setLikesCount((prev) => (newLikedState ? prev + 1 : prev - 1));
		onLike?.(post.id, newLikedState);
	};

	const handleBookmark = () => {
		const newBookmarkedState = !bookmarked;
		setBookmarked(newBookmarkedState);
		onBookmark?.(post.id, newBookmarkedState);
	};

	const handleCommentClick = () => {
		setShowComments((prev) => !prev);
	};

	const handleCommentSubmit = (commentText) => {
		if (onComment) {
			onComment(post.id, commentText);
			setCommentsCount((prev) => prev + 1);
		}
	};

	return (
		<motion.div
			className="overflow-hidden border border-transparent border-b-white/20 mb-4"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			transition={{ duration: 0.3 }}
			layout
		>
			<div className="flex">
				<div className="flex flex-col flex-1">
					<PostCardHeader
						author={post.author}
						verified={post.verified}
						location={post.location}
						position={post.position}
						timeAgo={post.timeAgo}
						pageTheme={pageTheme}
					/>

					<Suspense fallback={<PostCardSkeleton type="content" />}>
						<PostCardContent
							content={post.content}
							readinessUpdate={post.readinessUpdate}
							tractionUpdate={post.tractionUpdate}
							images={post.images}
							poll={post.poll}
							video={post.video}
							pageTheme={pageTheme}
						/>
					</Suspense>
				</div>

				{/* Vertical decoration */}
				<div className="flex flex-col items-center w-12 relative pt-4">
					{/* Circular logo at top */}
					<div className="w-10 h-10 absolute top-4 z-10">
						<Image
							src="/Images/CapitalHubLogoCircle.png"
							alt="Capital Hub Logo"
							width={30}
							height={30}
							className="w-full h-full object-cover rounded-full"
						/>
					</div>

					{/* Vertical line */}
					<div className="w-0.5 mt-1 bg-orange-800 flex-grow mx-auto" />
				</div>
			</div>
			<PostCardFooter
				likesCount={likesCount}
				commentsCount={commentsCount}
				liked={liked}
				bookmarked={bookmarked}
				onLike={handleLike}
				onComment={handleCommentClick}
				onShare={() => onShare?.(post.id)}
				onBookmark={handleBookmark}
				pageTheme={pageTheme}
				showCommentCount={true}
			/>

			{showComments && (
				<Suspense fallback={<PostCardSkeleton type="comments" />}>
					<PostCardComments
						postId={post.id}
						comments={post.comments}
						currentUser={currentUser}
						onCommentSubmit={handleCommentSubmit}
						pageTheme={pageTheme}
					/>
				</Suspense>
			)}
		</motion.div>
	);
}
