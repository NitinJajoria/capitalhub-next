"use client";

import { useState } from "react";
import { Heart, MessageSquare, Share, Calendar } from "lucide-react";
import { formatDate, limitWords } from "@/lib/utils";

export default function ActivitySection({ posts, isPrivate, theme, id }) {
	const [likedPosts, setLikedPosts] = useState({});

	// Filter posts based on profile type
	const filteredPosts = posts
		.filter((post) => (isPrivate ? true : !post.privatePost))
		.slice(0, isPrivate ? posts.length : 4); // Limit public posts

	if (filteredPosts.length === 0) return null;

	const handleLike = (postId) => {
		setLikedPosts((prev) => ({
			...prev,
			[postId]: !prev[postId],
		}));
	};

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">Activity</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{filteredPosts.map((post) => (
					<div
						key={post._id || post.id}
						className="bg-[var(--background-secondary)] rounded-lg overflow-hidden"
					>
						<div className="p-4">
							<p className="text-sm mb-4">
								{limitWords(
									post.description?.replace(/<[^>]*>/g, "") || "",
									50
								)}
							</p>

							{/* Post images */}
							{post.images && post.images.length > 0 && (
								<div className="grid grid-cols-2 gap-2 mb-4">
									{post.images.slice(0, 4).map((image, index) => (
										<div
											key={index}
											className={`bg-muted rounded-md overflow-hidden ${
												post.images.length === 1 ? "col-span-2 h-64" : "h-40"
											}`}
										>
											<img
												src={image || "/placeholder.svg"}
												alt={`Post image ${index + 1}`}
												className="h-full w-full object-cover"
											/>
										</div>
									))}

									{post.images.length > 4 && (
										<div className="col-span-2 text-center text-sm text-muted-foreground mt-1">
											+{post.images.length - 4} more images
										</div>
									)}
								</div>
							)}

							{/* Single post image */}
							{!post.images && post.image && (
								<div className="mb-4 bg-muted rounded-md overflow-hidden h-64">
									<img
										src={post.image || "/placeholder.svg"}
										alt="Post"
										className="h-full w-full object-cover"
									/>
								</div>
							)}

							{/* Poll options */}
							{post.pollOptions && post.pollOptions.length > 0 && (
								<div className="mb-4 space-y-2">
									{post.pollOptions.map((option, index) => (
										<div
											key={index}
											className="relative h-8 bg-muted/30 rounded-md overflow-hidden"
										>
											<div
												className="absolute top-0 left-0 h-full bg-primary/20"
												style={{ width: `${option.percentage || 0}%` }}
											></div>
											<div className="absolute inset-0 flex items-center justify-between px-3">
												<span className="text-sm">{option.text}</span>
												<span className="text-sm font-medium">
													{option.percentage || 0}%
												</span>
											</div>
										</div>
									))}
								</div>
							)}

							<div className="flex items-center justify-between text-sm text-muted-foreground">
								<div className="flex items-center gap-4">
									<button
										className={`flex items-center gap-1 ${
											likedPosts[post._id] ? "text-red-500" : ""
										}`}
										onClick={() => handleLike(post._id)}
									>
										<Heart className="h-4 w-4" />
										<span>
											{(post.likes?.length || 0) +
												(likedPosts[post._id] ? 1 : 0)}
										</span>
									</button>

									<button className="flex items-center gap-1">
										<MessageSquare className="h-4 w-4" />
										<span>{post.comments?.length || 0}</span>
									</button>

									<button className="flex items-center gap-1">
										<Share className="h-4 w-4" />
										<span>{post.resharedCount || 0}</span>
									</button>
								</div>

								<div className="flex items-center">
									<Calendar className="h-4 w-4 mr-1" />
									<span>{formatDate(post.createdAt)}</span>
								</div>
							</div>

							{/* Private post details - only shown in private profile */}
							{isPrivate && post.privateDetails && (
								<div className="mt-3 bg-muted/30 p-3 rounded-md text-sm">
									<h4 className="text-xs font-medium text-muted-foreground mb-1">
										Private Details
									</h4>
									<p>{post.privateDetails}</p>
								</div>
							)}
						</div>
					</div>
				))}

				{!isPrivate && posts.length > 4 && (
					<div className="text-center">
						<button className="text-sm text-primary hover:underline">
							View all {posts.length} posts
						</button>
					</div>
				)}
			</div>
		</section>
	);
}
