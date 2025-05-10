"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatDistanceToNow } from "date-fns";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";

export default function PostCardComments({
	postId,
	comments = [],
	currentUser,
	onCommentSubmit,
	pageTheme = "startup",
}) {
	const [newComment, setNewComment] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	const handleSubmit = async () => {
		if (!newComment.trim()) return;

		setIsSubmitting(true);
		try {
			await onCommentSubmit(newComment);
			setNewComment("");
		} catch (error) {
			console.error("Failed to submit comment:", error);
		} finally {
			setIsSubmitting(false);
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
					<AvatarImage src={Avatar1.src} alt={currentUser?.name || "User"} />
					<AvatarFallback>
						{currentUser?.name?.substring(0, 2) || "U"}
					</AvatarFallback>
				</Avatar>

				<div className="flex-1">
					<Textarea
						placeholder="Add a comment..."
						value={newComment}
						onChange={(e) => setNewComment(e.target.value)}
						className={`min-h-[60px] resize-none mb-2 border border-white/20 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[1px] focus:ring-${themeColor}-500 outline-none`}
					/>

					<div className="flex justify-end">
						<Button
							onClick={handleSubmit}
							disabled={!newComment.trim() || isSubmitting}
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
								key={comment.id}
								className="flex gap-3"
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								transition={{ duration: 0.2 }}
							>
								<Avatar className="h-8 w-8 flex-shrink-0">
									<AvatarImage src={Avatar1.src} alt={comment.author.name} />
									<AvatarFallback>
										{comment.author.name.substring(0, 2)}
									</AvatarFallback>
								</Avatar>

								<div className="flex-1">
									<div className="bg-muted/30 rounded-lg p-3">
										<div className="flex items-center gap-2 mb-1">
											<span className="font-medium text-sm">
												{comment.author.name}
											</span>
											{comment.author.position && (
												<span className="text-xs text-muted-foreground">
													{comment.author.position}
												</span>
											)}
										</div>
										<p className="text-sm">{comment.text}</p>
									</div>

									<div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
										<span>
											{formatDistanceToNow(new Date(comment.createdAt), {
												addSuffix: true,
											})}
										</span>
										<button className="hover:text-foreground">Like</button>
										<button className="hover:text-foreground">Reply</button>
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
