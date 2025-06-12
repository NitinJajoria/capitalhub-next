"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Plus,
	Filter,
	Calendar,
	Users,
	ExternalLink,
	MessageCircle,
	X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
const PostCard = lazy(() => import("@/components/Shared/HomePage/PostCard"));
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";

// Dummy data for testing
import { serverData } from "@/constants/FeedPostCard.js";

// Dummy data for posts
const dummyPosts = [
	{
		id: "1",
		author: {
			name: "John Doe",
			avatar: "/placeholder.svg?height=40&width=40",
			title: "Founder & CEO",
		},
		content:
			"Excited to share our latest product update! We've been working hard on improving the user experience.",
		timestamp: "2 hours ago",
		likes: 24,
		comments: 8,
	},
	{
		id: "2",
		author: {
			name: "Jane Smith",
			avatar: "/placeholder.svg?height=40&width=40",
			title: "Product Manager",
		},
		content:
			"Just attended an amazing webinar on startup growth strategies. Key takeaway: focus on customer retention!",
		timestamp: "5 hours ago",
		likes: 18,
		comments: 12,
	},
];

// Dummy data for upcoming events
const dummyEvents = [
	{
		id: "1",
		title: "Startup Pitch Night",
		date: "Jan 25, 2024",
		time: "6:00 PM",
		attendees: 45,
		type: "Event",
	},
	{
		id: "2",
		title: "Product Strategy Webinar",
		date: "Jan 28, 2024",
		time: "2:00 PM",
		attendees: 120,
		type: "Webinar",
	},
];

// Dummy data for featured products
const dummyProducts = [
	{
		id: "1",
		name: "Startup Toolkit",
		description: "Complete guide for early-stage startups",
		price: "Free",
		image: "/placeholder.svg?height=80&width=80",
	},
	{
		id: "2",
		name: "Growth Playbook",
		description: "Proven strategies for scaling your business",
		price: "₹999",
		image: "/placeholder.svg?height=80&width=80",
	},
];

// Loading fallback
const LoadingFallback = () => (
	<div className="w-full h-40 rounded-lg bg-card animate-pulse"></div>
);

export default function CommunityHome({ community, currentUser }) {
	const pageTheme = "startup";
	const [posts, setPosts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [filterType, setFilterType] = useState("all");
	const [newPostContent, setNewPostContent] = useState("");
	const [showWhatsAppBanner, setShowWhatsAppBanner] = useState(true);

	const dummyUser = {
		firstName: "Nitin",
		lastName: "Kumar",
		profilePicture: Avatar1,
	};

	// useEffect(() => {
	// 	// Simulate loading posts
	// 	setTimeout(() => {
	// 		setPosts(dummyPosts);
	// 		setLoading(false);
	// 	}, 1000);
	// }, []);

	useEffect(() => {
		// Set the server data as posts
		setPosts(serverData.data);
		setLoading(false);
	}, []);

	const handleCreatePost = () => {
		if (!newPostContent.trim()) return;

		const newPost = {
			id: Date.now().toString(),
			author: {
				name: `${currentUser?.firstName} ${currentUser?.lastName}`,
				avatar: currentUser?.profilePicture || "/placeholder.svg",
				title: currentUser?.designation || "Member",
			},
			content: newPostContent,
			timestamp: "Just now",
			likes: 0,
			comments: 0,
		};

		setPosts([newPost, ...posts]);
		setNewPostContent("");
	};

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

	if (loading) {
		return (
			<div className="space-y-6">
				{/* Loading skeletons */}
				{Array(3)
					.fill(0)
					.map((_, i) => (
						<Card
							key={i}
							className="animate-pulse bg-[#11131a] border-[#11131a]/20"
						>
							<CardContent className="p-6">
								<div className="flex items-center space-x-4 mb-4">
									<div className="h-10 w-10 bg-gray-800 rounded-full" />
									<div className="space-y-2">
										<div className="h-4 w-32 bg-gray-800 rounded" />
										<div className="h-3 w-24 bg-gray-800 rounded" />
									</div>
								</div>
								<div className="space-y-2">
									<div className="h-4 w-full bg-gray-800 rounded" />
									<div className="h-4 w-3/4 bg-gray-800 rounded" />
								</div>
							</CardContent>
						</Card>
					))}
			</div>
		);
	}

	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
			{/* Main Content */}
			<div className="lg:col-span-2 space-y-6">
				{/* WhatsApp Banner */}
				{showWhatsAppBanner && community?.whatsapp_group_link && (
					<Card className="border-green-900 bg-green-950">
						<CardContent className="p-4">
							<div className="flex items-center justify-between">
								<div className="flex items-center space-x-3">
									<div className="h-10 w-10 bg-green-600 rounded-full flex items-center justify-center">
										<MessageCircle className="h-5 w-5 text-white" />
									</div>
									<div>
										<h3 className="font-semibold text-green-400">
											Join our WhatsApp Community
										</h3>
										<p className="text-sm text-green-500">
											Get instant updates and connect with members
										</p>
									</div>
								</div>

								<div className="flex items-center space-x-2">
									<Button
										className="bg-green-600 hover:bg-green-700 text-white"
										size="sm"
									>
										Join Now
									</Button>

									<X
										size={24}
										onClick={() => setShowWhatsAppBanner(false)}
										className="h-6 w-6 text-green-600 hover:text-green-700 cursor-pointer"
									/>
								</div>
							</div>
						</CardContent>
					</Card>
				)}

				{/* Create Post */}
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-4">
						<div className="flex items-start space-x-3">
							<Avatar>
								<AvatarImage
									src={currentUser?.profilePicture || "/placeholder.svg"}
								/>
								<AvatarFallback>
									{currentUser?.firstName?.charAt(0)}
								</AvatarFallback>
							</Avatar>
							<div className="flex-1">
								<Input
									placeholder="Share your thoughts with the community..."
									value={newPostContent}
									onChange={(e) => setNewPostContent(e.target.value)}
									className="mb-3 bg-[var(--background-tertiary)] border-[var(--background-tertiary)]/20"
								/>
								<div className="flex items-center justify-between">
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button
												variant="ghost"
												size="sm"
												className="w-[128px] bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
											>
												<Filter className="h-4 w-4 mr-2" />
												Filter: {filterType}
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent className="bg-linear-to-r from-[#fd5901] to-[#9306ff] border-none">
											<DropdownMenuItem
												onClick={() => setFilterType("all")}
												className="cursor-pointer"
											>
												All Posts
											</DropdownMenuItem>
											<DropdownMenuItem
												onClick={() => setFilterType("admin")}
												className="cursor-pointer"
											>
												Admin Posts
											</DropdownMenuItem>
											<DropdownMenuItem
												onClick={() => setFilterType("members")}
												className="cursor-pointer"
											>
												Member Posts
											</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>

									<Button
										onClick={handleCreatePost}
										disabled={!newPostContent.trim()}
										className="w-fit bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
									>
										<Plus className="h-4 w-4 mr-2" />
										Post
									</Button>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Posts Feed */}
				{/* <div className="space-y-4">
					{posts.map((post, index) => (
						<motion.div
							key={post.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.1 }}
						>
							<Card className="bg-[#11131a] border-[#11131a]/20">
								<CardContent className="p-6">
									<div className="flex items-center space-x-3 mb-4">
										<Avatar>
											<AvatarImage
												src={post.author.avatar || "/placeholder.svg"}
											/>
											<AvatarFallback>
												{post.author.name.charAt(0)}
											</AvatarFallback>
										</Avatar>
										<div>
											<p className="font-medium">{post.author.name}</p>
											<p className="text-sm text-gray-400">
												{post.author.title}
											</p>
										</div>
										<div className="ml-auto text-sm text-gray-400">
											{post.timestamp}
										</div>
									</div>

									<p className="mb-4">{post.content}</p>

									<div className="flex items-center space-x-4 text-sm text-gray-400">
										<button className="hover:text-white">
											❤️ {post.likes}
										</button>
										<button className="hover:text-white">
											💬 {post.comments}
										</button>
										<button className="hover:text-white">🔄 Share</button>
									</div>
								</CardContent>
							</Card>
						</motion.div>
					))}
				</div> */}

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
			</div>

			{/* Sidebar */}
			<div className="space-y-6">
				{/* Upcoming Events */}
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-4">
						<h2 className="w-fit text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mb-4 flex items-center gap-2">
							<Calendar className="h-5 w-5 text-[#fd5901]" />
							Upcoming Events
						</h2>
						<div className="space-y-4">
							{dummyEvents.map((event) => (
								<div
									key={event.id}
									className="flex items-center justify-between p-3 bg-[var(--background-tertiary)] rounded-lg"
								>
									<div>
										<p className="font-medium text-sm">{event.title}</p>
										<p className="text-xs text-gray-400">
											{event.date} • {event.time}
										</p>
										<div className="flex items-center gap-1 mt-1">
											<Users className="h-3 w-3" />
											<span className="text-xs text-gray-400">
												{event.attendees} attending
											</span>
										</div>
									</div>
									<Badge
										variant="outline"
										className="bg-transparent border-gray-700"
									>
										{event.type}
									</Badge>
								</div>
							))}
							<Button
								variant="default"
								className="w-full bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
								size="sm"
							>
								View All Events
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Featured Products */}
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-4">
						<h2 className="w-fit text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mb-4">
							Featured Products
						</h2>
						<div className="space-y-4">
							{dummyProducts.map((product) => (
								<div
									key={product.id}
									className="flex items-center space-x-3 p-3 bg-[var(--background-tertiary)] rounded-lg"
								>
									<div className="h-12 w-12 bg-[var(--background-secondary)] rounded-md flex items-center justify-center">
										<ExternalLink className="h-6 w-6 text-gray-400" />
									</div>
									<div className="flex-1">
										<p className="font-medium text-sm">{product.name}</p>
										<p className="text-xs text-gray-400">
											{product.description}
										</p>
										<Badge
											variant="secondary"
											className="mt-1 bg-[var(--background-secondary)] text-gray-200"
										>
											{product.price}
										</Badge>
									</div>
								</div>
							))}
							<Button
								variant="default"
								className="w-full bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
								size="sm"
							>
								View All Products
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* Community Stats */}
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-4">
						<h2 className="w-fit text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mb-4">
							Community Stats
						</h2>
						<div className="space-y-3">
							<div className="flex justify-between">
								<span className="text-sm text-gray-400">Total Members</span>
								<span className="font-medium">
									{community?.members?.length || 0}
								</span>
							</div>
							<div className="flex justify-between">
								<span className="text-sm text-gray-400">Posts This Week</span>
								<span className="font-medium">24</span>
							</div>
							<div className="flex justify-between">
								<span className="text-sm text-gray-400">Active Today</span>
								<span className="font-medium">12</span>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
