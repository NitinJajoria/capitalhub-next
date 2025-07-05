"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, MessageCircle, Share2, Flame, Repeat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";

export default function PostCardFooter({
	post,
	onLike,
	onComment,
	onShare,
	onBookmark,
	pageTheme = "startup",
	showCommentCount = true,
}) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";
	const defaultAvatars = [Avatar1, Avatar2, Avatar3];

	return (
		<motion.div
			className="pl-4 pr-2 py-3 pt-0 flex items-center justify-between" // border-t border-white/20
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.2, delay: 0.2 }}
		>
			{/* Action buttons */}
			<div className="flex justify-start gap-5">
				<Button
					variant="ghost"
					size="icon"
					className={`cursor-pointer h-10 w-10 ${
						post.isLiked ? `text-${themeColor}-500` : ""
					}`}
					onClick={onLike}
				>
					<Flame
						className={`h-10 w-10 mr-1 ${
							post.isLiked
								? `text-${themeColor}-500 fill-${themeColor}-500`
								: ""
						}`}
					/>
					{/* <span className="text-xs">Like</span> */}
				</Button>

				<Button
					variant="ghost"
					size="icon"
					onClick={onComment}
					className="cursor-pointer h-10 w-10"
				>
					<MessageCircle className="h-10 w-10 mr-1" />
					{/* <span className="text-xs">Comment</span> */}
				</Button>

				<Button
					variant="ghost"
					size="icon"
					className="cursor-pointer h-10 w-10"
				>
					<Repeat className="h-10 w-10 mr-1" />
					{/* <span className="text-xs">Repost</span> */}
				</Button>

				<Button
					variant="ghost"
					size="icon"
					onClick={onShare}
					className="cursor-pointer h-10 w-10"
				>
					<Share2 className="h-10 w-10 mr-1" />
					{/* <span className="text-xs">Share</span> */}
				</Button>

				<Button
					variant="ghost"
					size="icon"
					className={`cursor-pointer h-10 w-10 ${
						post.isSaved ? `text-${themeColor}-500` : ""
					}`}
					onClick={onBookmark}
				>
					<Bookmark
						className={`h-10 w-10 mr-1 ${
							post.isSaved
								? `text-${themeColor}-500 fill-${themeColor}-500`
								: ""
						}`}
					/>
					{/* <span className="text-xs">Save</span> */}
				</Button>
			</div>

			{/* Engagement counts */}
			{(post.likeCount > 0 || post.commentCount > 0) && (
				<div className="flex items-center text-xs text-muted-foreground mb-2">
					{post.likeCount > 0 && (
						<div className="flex items-center mr-3">
							<span className="mr-1">❤️</span>
							<span>
								{post.likeCount} {post.likeCount === 1 ? "like" : "likes"}
							</span>
						</div>
					)}

					{post.commentCount > 0 && showCommentCount && (
						<div className="flex items-center  mr-3">
							<span>
								{post.commentCount}{" "}
								{post.commentCount === 1 ? "reply" : "replies"}
							</span>
						</div>
					)}

					<div className="flex -space-x-2">
						{defaultAvatars.map((avatar, i) => (
							<Avatar key={i} className="border-2 border-gray-900 w-10 h-10">
								<AvatarImage src={avatar.src} alt={`User ${i + 1}`} />
								<AvatarFallback>U{i + 1}</AvatarFallback>
							</Avatar>
						))}
					</div>
				</div>
			)}
		</motion.div>
	);
}
