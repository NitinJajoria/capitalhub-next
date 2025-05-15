"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	ThumbsUp,
	ThumbsDown,
	Reply,
	ChevronDown,
	ChevronUp,
	Trash2,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { formatDistanceToNow } from "date-fns";

export default function ProductComments({ product, onCommentAdded }) {
	const [commentText, setCommentText] = useState("");
	const [isSupporting, setIsSupporting] = useState(true);
	const [filter, setFilter] = useState("all");
	const [replyingTo, setReplyingTo] = useState(null);
	const [replyText, setReplyText] = useState("");
	const [expandedReplies, setExpandedReplies] = useState({});
	const commentInputRef = useRef(null);

	if (!product) return null;

	const { comments = [] } = product;

	// Filter comments based on selected filter
	const filteredComments = comments.filter((comment) => {
		if (filter === "all") return true;
		if (filter === "support") return comment.isSupporting;
		if (filter === "roast") return !comment.isSupporting;
		return true;
	});

	const handleCommentSubmit = () => {
		if (!commentText.trim()) return;

		const newComment = {
			id: `temp-${Date.now()}`,
			text: commentText,
			isSupporting,
			author: {
				id: "current-user",
				name: "Current User",
				avatar:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
			},
			createdAt: new Date().toISOString(),
			upvotes: 0,
			downvotes: 0,
			replies: [],
		};

		if (onCommentAdded) {
			onCommentAdded(newComment);
		}

		setCommentText("");
	};

	const handleReplySubmit = (commentId) => {
		if (!replyText.trim()) return;

		const updatedComments = comments.map((comment) => {
			if (comment.id === commentId) {
				return {
					...comment,
					replies: [
						...comment.replies,
						{
							id: `reply-${Date.now()}`,
							text: replyText,
							author: {
								id: "current-user",
								name: "Current User",
								avatar: "/placeholder.svg?height=40&width=40",
							},
							createdAt: new Date().toISOString(),
							upvotes: 0,
							downvotes: 0,
						},
					],
				};
			}
			return comment;
		});

		// Update product with new comments
		if (onCommentAdded) {
			// This is a simplified approach - in a real app, you'd update the specific comment
			onCommentAdded(updatedComments[0]);
		}

		setReplyText("");
		setReplyingTo(null);

		// Ensure replies are expanded for this comment
		setExpandedReplies((prev) => ({
			...prev,
			[commentId]: true,
		}));
	};

	const toggleReplies = (commentId) => {
		setExpandedReplies((prev) => ({
			...prev,
			[commentId]: !prev[commentId],
		}));
	};

	const handleVote = (commentId, isUpvote) => {
		// Implementation would update votes in the actual data
		console.log(`${isUpvote ? "Upvoted" : "Downvoted"} comment ${commentId}`);
	};

	const handleReplyVote = (commentId, replyId, isUpvote) => {
		// Implementation would update votes in the actual data
		console.log(
			`${
				isUpvote ? "Upvoted" : "Downvoted"
			} reply ${replyId} on comment ${commentId}`
		);
	};

	return (
		<div className="space-y-6">
			<h2 className="text-xl font-bold">Comments</h2>

			{/* Comment input */}
			<div className="bg-gray-800/30 rounded-lg p-4">
				<div className="flex gap-4">
					<Avatar className="h-10 w-10">
						<AvatarImage
							src="https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp"
							alt="Your Avatar"
						/>
						<AvatarFallback>YA</AvatarFallback>
					</Avatar>
					<div className="flex-1 space-y-4">
						<Textarea
							ref={commentInputRef}
							placeholder="Add a comment..."
							value={commentText}
							onChange={(e) => setCommentText(e.target.value)}
							className="min-h-[100px] bg-gray-800 border-gray-700"
						/>
						<div className="flex flex-wrap items-center justify-between gap-4">
							<div className="flex gap-2">
								<Button
									variant={isSupporting ? "default" : "outline"}
									size="sm"
									className={
										isSupporting ? "bg-green-600 hover:bg-green-700" : ""
									}
									onClick={() => setIsSupporting(true)}
								>
									<ThumbsUp className="h-4 w-4 mr-2" />
									Support
								</Button>
								<Button
									variant={!isSupporting ? "default" : "outline"}
									size="sm"
									className={!isSupporting ? "bg-red-600 hover:bg-red-700" : ""}
									onClick={() => setIsSupporting(false)}
								>
									<ThumbsDown className="h-4 w-4 mr-2" />
									Roast
								</Button>
							</div>
							<Button
								onClick={handleCommentSubmit}
								disabled={!commentText.trim()}
							>
								Comment
							</Button>
						</div>
					</div>
				</div>
			</div>

			{/* Filter dropdown */}
			<div className="flex items-center gap-2">
				<span className="text-sm text-gray-400">Filter:</span>
				<Select value={filter} onValueChange={setFilter}>
					<SelectTrigger className="w-[180px] bg-gray-800 border-gray-700">
						<SelectValue placeholder="Filter comments" />
					</SelectTrigger>
					<SelectContent className="bg-gray-800">
						{/* All Comments, Support Only, Roast Only, Most Liked, Most Recent, Most Replied, Least Replied, Least Likes */}
						<SelectItem value="all">All Comments</SelectItem>
						<SelectItem value="support">Support Only</SelectItem>
						<SelectItem value="roast">Roast Only</SelectItem>
						<SelectItem value="most-liked">Most Liked</SelectItem>
						<SelectItem value="most-recent">Most Recent</SelectItem>
						<SelectItem value="most-replied">Most Replied</SelectItem>
						<SelectItem value="least-replied">Least Replied</SelectItem>
						<SelectItem value="least-liked">Least Liked</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{/* Comments list */}
			<div className="space-y-6">
				{filteredComments.length === 0 ? (
					<p className="text-center text-gray-400 py-8">
						No comments yet. Be the first to comment!
					</p>
				) : (
					filteredComments.map((comment) => (
						<motion.div
							key={comment.id}
							className={`bg-gray-800/30 rounded-lg overflow-hidden border-l-4 ${
								comment.isSupporting ? "border-green-600" : "border-red-600"
							}`}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3 }}
						>
							<div className="p-4">
								<div className="flex gap-4">
									<Avatar className="h-10 w-10">
										<AvatarImage
											src={comment.author.avatar || "/placeholder.svg"}
											alt={comment.author.name}
										/>
										<AvatarFallback>
											{comment.author.name.charAt(0)}
										</AvatarFallback>
									</Avatar>
									<div className="flex-1">
										<div className="flex items-center gap-2 mb-1">
											<span className="font-medium">{comment.author.name}</span>
											<span className="text-xs text-gray-400">
												{formatDistanceToNow(new Date(comment.createdAt), {
													addSuffix: true,
												})}
											</span>
										</div>
										<p className="text-gray-300">{comment.text}</p>
										<div className="flex items-center gap-4 mt-3">
											<div className="flex items-center gap-1">
												<Button
													variant="ghost"
													size="sm"
													className="h-8 px-2 text-gray-400 hover:text-white"
													onClick={() => handleVote(comment.id, true)}
												>
													<ThumbsUp className="h-4 w-4 mr-1" />
													<span>{comment.upvotes}</span>
												</Button>
												<Button
													variant="ghost"
													size="sm"
													className="h-8 px-2 text-gray-400 hover:text-white"
													onClick={() => handleVote(comment.id, false)}
												>
													<ThumbsDown className="h-4 w-4 mr-1" />
													<span>{comment.downvotes}</span>
												</Button>
											</div>
											<Button
												variant="ghost"
												size="sm"
												className="h-8 px-2 text-gray-400 hover:text-white"
												onClick={() =>
													setReplyingTo(
														replyingTo === comment.id ? null : comment.id
													)
												}
											>
												<Reply className="h-4 w-4 mr-1" />
												Reply
											</Button>
											{comment.replies && comment.replies.length > 0 && (
												<Button
													variant="ghost"
													size="sm"
													className="h-8 px-2 text-gray-400 hover:text-white"
													onClick={() => toggleReplies(comment.id)}
												>
													{expandedReplies[comment.id] ? (
														<>
															<ChevronUp className="h-4 w-4 mr-1" />
															Hide Replies ({comment.replies.length})
														</>
													) : (
														<>
															<ChevronDown className="h-4 w-4 mr-1" />
															Show Replies ({comment.replies.length})
														</>
													)}
												</Button>
											)}
										</div>
									</div>
								</div>
							</div>

							{/* Reply input */}
							<AnimatePresence>
								{replyingTo === comment.id && (
									<motion.div
										className="px-4 pb-4 pl-14"
										initial={{ opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}
										exit={{ opacity: 0, height: 0 }}
										transition={{ duration: 0.2 }}
									>
										<div className="bg-gray-700/50 rounded-lg p-3">
											<Textarea
												placeholder={`Reply to ${comment.author.name}...`}
												value={replyText}
												onChange={(e) => setReplyText(e.target.value)}
												className="min-h-[80px] bg-gray-800 border-gray-700 mb-3"
											/>
											<div className="flex justify-end gap-2">
												<Button
													variant="outline"
													size="sm"
													onClick={() => setReplyingTo(null)}
												>
													Cancel
												</Button>
												<Button
													size="sm"
													onClick={() => handleReplySubmit(comment.id)}
													disabled={!replyText.trim()}
												>
													Reply
												</Button>
											</div>
										</div>
									</motion.div>
								)}
							</AnimatePresence>

							{/* Replies */}
							<AnimatePresence>
								{expandedReplies[comment.id] &&
									comment.replies &&
									comment.replies.length > 0 && (
										<motion.div
											className="border-t border-gray-700 pl-14 pr-4 py-3"
											initial={{ opacity: 0, height: 0 }}
											animate={{ opacity: 1, height: "auto" }}
											exit={{ opacity: 0, height: 0 }}
											transition={{ duration: 0.3 }}
										>
											<div className="space-y-4">
												{comment.replies.map((reply) => (
													<div key={reply.id} className="flex gap-3">
														<Avatar className="h-8 w-8">
															<AvatarImage
																src={reply.author.avatar || "/placeholder.svg"}
																alt={reply.author.name}
															/>
															<AvatarFallback>
																{reply.author.name.charAt(0)}
															</AvatarFallback>
														</Avatar>
														<div className="flex-1">
															<div className="flex items-center gap-2 mb-1">
																<span className="font-medium text-sm">
																	{reply.author.name}
																</span>
																<span className="text-xs text-gray-400">
																	{formatDistanceToNow(
																		new Date(reply.createdAt),
																		{ addSuffix: true }
																	)}
																</span>
															</div>
															<p className="text-sm text-gray-300">
																{reply.text}
															</p>
															<div className="flex items-center gap-2 mt-2">
																<Button
																	variant="ghost"
																	size="sm"
																	className="h-6 px-1 text-xs text-gray-400 hover:text-white"
																	onClick={() =>
																		handleReplyVote(comment.id, reply.id, true)
																	}
																>
																	<ThumbsUp className="h-3 w-3 mr-1" />
																	<span>{reply.upvotes}</span>
																</Button>
																<Button
																	variant="ghost"
																	size="sm"
																	className="h-6 px-1 text-xs text-gray-400 hover:text-white"
																	onClick={() =>
																		handleReplyVote(comment.id, reply.id, false)
																	}
																>
																	<ThumbsDown className="h-3 w-3 mr-1" />
																	<span>{reply.downvotes}</span>
																</Button>
																{reply.author.id === "current-user" && (
																	<Button
																		variant="ghost"
																		size="sm"
																		className="h-6 px-1 text-xs text-red-400 hover:text-red-300"
																	>
																		<Trash2 className="h-3 w-3" />
																	</Button>
																)}
															</div>
														</div>
													</div>
												))}
											</div>
										</motion.div>
									)}
							</AnimatePresence>
						</motion.div>
					))
				)}
			</div>
		</div>
	);
}
