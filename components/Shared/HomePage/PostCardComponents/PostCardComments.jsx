"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
// Import RTK Query hooks
import {
	usePostCommentMutation,
	useToggleLikeCommentMutation,
} from "@/redux/api/postApi.js";
// Current user details
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";
import { toast } from "react-hot-toast";

export default function PostCardComments({
	postId,
	comments = [],
	onCommentSubmit, // This prop might not be needed anymore since we're using RTK Query
	pageTheme = "startup",
}) {
	const { fullName, profilePic, userId } = useCurrentUserData(); // Make sure userId is available
	const [newComment, setNewComment] = useState("");

	// RTK Query mutations
	const [postComment, { isLoading: isSubmitting }] = usePostCommentMutation();
	const [toggleLikeComment] = useToggleLikeCommentMutation();

	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	const handleSubmit = async () => {
		if (!newComment.trim() || !userId) return;

		try {
			const result = await postComment({
				postId,
				userId,
				text: newComment.trim(),
			}).unwrap();

			// Clear the input on success
			setNewComment("");

			// Optional: Call the parent callback if needed for additional handling
			// if (onCommentSubmit) {
			// 	onCommentSubmit(newComment);
			// }

			console.log("Comment posted successfully:", result);
			if (result.status) {
				toast.success(result.message);
			} else {
				toast.error(result.message);
			}
		} catch (error) {
			console.error("Failed to submit comment:", error);
			toast.error(error);
			// You might want to show a toast or error message here
		}
	};

	const handleLikeComment = async (commentId) => {
		try {
			const result = await toggleLikeComment({
				postId,
				commentId,
			}).unwrap();

			console.log("Comment like toggled:", result);
			if (result.status) {
				toast.success(result.message);
			} else {
				toast.error(result.message);
			}
		} catch (error) {
			console.error("Failed to toggle like on comment:", error);
			toast.error(error);
		}
	};

	return (
		<motion.div
			className="border-t border-white/20 px-4 py-3"
			initial={{ opacity: 0, height: 0 }}
			animate={{ opacity: 1, height: "auto" }}
			exit={{ opacity: 0, height: 0 }}
			transition={{ duration: 0.3 }}
		>
			{/* Comment input */}
			<div className="flex gap-3 mb-4">
				<Avatar className="h-10 w-10">
					<AvatarImage src={profilePic} alt={fullName?.substring(0, 2)} />
					<AvatarFallback>{fullName?.substring(0, 2) || "U"}</AvatarFallback>
				</Avatar>

				<div className="flex-1">
					<Textarea
						placeholder="Add a comment..."
						value={newComment}
						onChange={(e) => setNewComment(e.target.value)}
						className={`min-h-[60px] resize-none mb-2 border border-white/20 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px] focus:ring-${themeColor}-500 outline-none`}
						disabled={isSubmitting}
					/>

					<div className="flex justify-end">
						<Button
							onClick={handleSubmit}
							disabled={!newComment.trim() || isSubmitting || !userId}
							className={`bg-${themeColor}-500 hover:bg-${themeColor}-600`}
							size="sm"
						>
							{isSubmitting ? "Posting..." : "Post"}
						</Button>
					</div>
				</div>
			</div>

			{/* Comments list */}
			<h3 className="font-medium mb-3">Comments</h3>

			<AnimatePresence>
				{comments.length > 0 ? (
					<div className="space-y-4">
						{comments.map((comment) => (
							<motion.div
								key={comment._id}
								className="flex gap-4 p-3"
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								transition={{ duration: 0.2 }}
							>
								<Avatar className="h-8 w-8 flex-shrink-0">
									<AvatarImage
										src={comment.userImage ? comment.userImage : Avatar1.src}
										alt={comment.user}
									/>
									<AvatarFallback>
										{comment.user?.substring(0, 2) || "U"}
									</AvatarFallback>
								</Avatar>

								<div className="flex-1">
									<div className="bg-muted/30 rounded-lg pb-3">
										<div className="flex items-center gap-2 mb-1">
											<span className="font-medium text-sm">
												{comment.user}
											</span>
											{comment.userDesignation && (
												<span className="text-xs text-muted-foreground">
													{comment.userDesignation}
												</span>
											)}
										</div>
										<p className="text-sm">{comment.text}</p>
									</div>

									<div className="flex items-center justify-between gap-3 mt-1 text-xs text-muted-foreground">
										<div className="flex items-center gap-2">
											<span className="">
												{comment.likesCount || 0}{" "}
												{(comment.likesCount || 0) !== 1 ? "Likes" : "Like"}
											</span>
											<button
												onClick={() => handleLikeComment(comment._id)}
												className={`${
													comment.isLiked
														? `text-${themeColor}-500 font-medium cursor-pointer`
														: `hover:text-${themeColor}-500 cursor-pointer underline`
												} transition-colors`}
											>
												{comment.isLiked ? "Unlike" : "Like"}
											</button>
										</div>
										<span className={`text-${themeColor}-500`}>
											{comment.createdAt}
										</span>
									</div>
								</div>
							</motion.div>
						))}
					</div>
				) : (
					<p className="text-sm text-muted-foreground text-center py-4">
						No comments yet. Be the first to comment!
					</p>
				)}
			</AnimatePresence>
		</motion.div>
	);
}
