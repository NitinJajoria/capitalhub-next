"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Heart,
	MessageCircle,
	Share,
	Bookmark,
	MoreHorizontal,
	FileText,
} from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function PostsCard({ userId, userData }) {
	const { highlightColor } = useCurrentSection();
	const [activeTab, setActiveTab] = useState("featured");

	// Get posts from userData or use empty arrays
	const userPosts = userData?.posts || [];
	const savedPosts = userData?.savedPosts || [];
	const companyPosts = userData?.companyPosts || [];

	// Mock data structure for posts
	const mockPosts = {
		featured: userPosts.slice(0, 2), // Show first 2 posts as featured
		company: companyPosts,
		my: userPosts,
		saved: savedPosts,
	};

	const PostItem = ({ post }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-3"
		>
			<div className="flex items-start justify-between">
				<div className="flex items-start gap-3">
					<Avatar className="w-10 h-10">
						<AvatarImage
							src={
								post.author?.profilePicture ||
								userData?.profilePicture ||
								"/placeholder.svg"
							}
						/>
						<AvatarFallback className="bg-[var(--background-tertiary)]">
							{post.author?.firstName?.[0] || userData?.firstName?.[0] || "U"}
							{post.author?.lastName?.[0] || userData?.lastName?.[0] || ""}
						</AvatarFallback>
					</Avatar>
					<div>
						<h4 className="font-semibold">
							{post.author?.firstName && post.author?.lastName
								? `${post.author.firstName} ${post.author.lastName}`
								: `${userData?.firstName || ""} ${
										userData?.lastName || ""
								  }`.trim() || "Unknown User"}
						</h4>
						<p className="text-sm text-gray-400">
							{post.author?.designation ||
								userData?.designation ||
								"No role specified"}
						</p>
						<p className="text-xs text-gray-500">
							{post.location || "Location not specified"} •{" "}
							{post.createdAt
								? new Date(post.createdAt).toLocaleDateString()
								: "Recently"}
						</p>
					</div>
				</div>
				<Button size="sm" variant="ghost">
					<MoreHorizontal className="w-4 h-4" />
				</Button>
			</div>

			<p className="text-gray-300">
				{post.content || post.description || "No content available"}
			</p>

			{post.image && (
				<div className="rounded-lg overflow-hidden">
					<img
						src={post.image || "/placeholder.svg"}
						alt="Post content"
						className="w-full h-48 object-cover"
					/>
				</div>
			)}

			<div className="flex items-center justify-between pt-2 border-t border-white/20">
				<div className="flex items-center gap-4">
					<Button
						size="sm"
						variant="ghost"
						className="cursor-pointer hover:text-red-400"
					>
						<Heart className="w-4 h-4 mr-1" />
						{post.likes?.length || 0}
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className="cursor-pointer hover:text-blue-400"
					>
						<MessageCircle className="w-4 h-4 mr-1" />
						{post.comments?.length || 0}
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className="cursor-pointer hover:text-green-400"
					>
						<Share className="w-4 h-4 mr-1" />
						{post.shares || 0}
					</Button>
				</div>
				<Button
					size="sm"
					variant="ghost"
					className="cursor-pointer hover:text-yellow-400"
				>
					<Bookmark className="w-4 h-4" />
				</Button>
			</div>
		</motion.div>
	);

	const EmptyState = ({ message }) => (
		<div className="text-center py-8">
			<FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
			<h3 className="font-medium text-gray-300 mb-1">No Posts Yet</h3>
			<p className="text-sm text-gray-500">{message}</p>
		</div>
	);

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<h2 className="text-xl font-semibold text-white">Posts</h2>
			</CardHeader>
			<CardContent>
				<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
					<TabsList className="grid w-full grid-cols-4 bg-[var(--background-secondary)]">
						<TabsTrigger
							value="featured"
							className={`data-[state=active]:bg-${highlightColor}-600 text-xs`}
						>
							Featured
						</TabsTrigger>
						<TabsTrigger
							value="company"
							className={`data-[state=active]:bg-${highlightColor}-600 text-xs`}
						>
							Company
						</TabsTrigger>
						<TabsTrigger
							value="my"
							className={`data-[state=active]:bg-${highlightColor}-600 text-xs`}
						>
							My Posts
						</TabsTrigger>
						<TabsTrigger
							value="saved"
							className={`data-[state=active]:bg-${highlightColor}-600 text-xs`}
						>
							Saved
						</TabsTrigger>
					</TabsList>

					<div className="mt-4">
						<TabsContent
							value="featured"
							className="grid grid-cols-1 lg:grid-cols-2 gap-4"
						>
							{mockPosts.featured.length > 0 ? (
								mockPosts.featured.map((post) => (
									<PostItem key={post._id || post.id} post={post} />
								))
							) : (
								<div className="col-span-full">
									<EmptyState message="No featured posts available." />
								</div>
							)}
						</TabsContent>

						<TabsContent
							value="company"
							className="grid grid-cols-1 lg:grid-cols-2 gap-4"
						>
							{mockPosts.company.length > 0 ? (
								mockPosts.company.map((post) => (
									<PostItem key={post._id || post.id} post={post} />
								))
							) : (
								<div className="col-span-full">
									<EmptyState message="No company posts available." />
								</div>
							)}
						</TabsContent>

						<TabsContent
							value="my"
							className="grid grid-cols-1 lg:grid-cols-2 gap-4"
						>
							{mockPosts.my.length > 0 ? (
								mockPosts.my.map((post) => (
									<PostItem key={post._id || post.id} post={post} />
								))
							) : (
								<div className="col-span-full">
									<EmptyState message="You haven't created any posts yet. Start sharing your thoughts!" />
								</div>
							)}
						</TabsContent>

						<TabsContent
							value="saved"
							className="grid grid-cols-1 lg:grid-cols-2 gap-4"
						>
							{mockPosts.saved.length > 0 ? (
								mockPosts.saved.map((post) => (
									<PostItem key={post._id || post.id} post={post} />
								))
							) : (
								<div className="col-span-full">
									<EmptyState message="No saved posts yet. Save posts you find interesting!" />
								</div>
							)}
						</TabsContent>
					</div>
				</Tabs>
			</CardContent>
		</Card>
	);
}
