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
} from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

const mockPosts = {
	featured: [
		{
			id: 1,
			author: "Nitin Kumar",
			avatar:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
			role: "Full Stack Developer",
			location: "Bangalore, India",
			time: "4 months ago",
			content: "testing",
			likes: 12,
			comments: 3,
			shares: 1,
		},
	],
	company: [
		{
			id: 2,
			author: "Nitin Kumar",
			avatar:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
			role: "Full Stack Developer",
			location: "Bangalore, India",
			time: "4 months ago",
			content:
				"Startups are built on ideas, but success comes from execution. 🚀 It's not about waiting",
			likes: 8,
			comments: 2,
			shares: 0,
		},
	],
	my: [
		{
			id: 3,
			author: "Nitin Kumar",
			avatar:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
			role: "Full Stack Developer",
			location: "Bangalore, India",
			time: "3 months ago",
			content: "Just shipped a new feature! Excited to see how users respond.",
			likes: 15,
			comments: 5,
			shares: 2,
		},
	],
	saved: [
		{
			id: 4,
			author: "John Doe",
			avatar:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
			role: "Product Manager",
			location: "San Francisco, USA",
			time: "1 week ago",
			content:
				"Great insights on product development and user experience design.",
			likes: 24,
			comments: 8,
			shares: 4,
		},
	],
};

export default function PostsCard({ userId }) {
	const { highlightColor } = useCurrentSection();
	const [activeTab, setActiveTab] = useState("featured");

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
						<AvatarImage src={post.avatar || "/placeholder.svg"} />
						<AvatarFallback className="bg-[var(--background-tertiary)]">
							{post.author
								.split(" ")
								.map((n) => n[0])
								.join("")}
						</AvatarFallback>
					</Avatar>
					<div>
						<h4 className="font-semibold">{post.author}</h4>
						<p className="text-sm">{post.role}</p>
						<p className="text-xs">
							{post.location} • {post.time}
						</p>
					</div>
				</div>
				<Button size="sm" variant="ghost">
					<MoreHorizontal className="w-4 h-4" />
				</Button>
			</div>

			<p className="text-slate-300">{post.content}</p>

			<div className="flex items-center justify-between pt-2 border-t border-white/20">
				<div className="flex items-center gap-4">
					<Button
						size="sm"
						variant="ghost"
						className="cursor-pointer hover:text-red-400"
					>
						<Heart className="w-4 h-4 mr-1" />
						{post.likes}
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className="cursor-pointer hover:text-blue-400"
					>
						<MessageCircle className="w-4 h-4 mr-1" />
						{post.comments}
					</Button>
					<Button
						size="sm"
						variant="ghost"
						className="cursor-pointer hover:text-green-400"
					>
						<Share className="w-4 h-4 mr-1" />
						{post.shares}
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
							{mockPosts.featured.map((post) => (
								<PostItem key={post.id} post={post} />
							))}
						</TabsContent>

						<TabsContent value="company" className="grid grid-cols-2 gap-4">
							{mockPosts.company.map((post) => (
								<PostItem key={post.id} post={post} />
							))}
						</TabsContent>

						<TabsContent value="my" className="grid grid-cols-2 gap-4">
							{mockPosts.my.map((post) => (
								<PostItem key={post.id} post={post} />
							))}
						</TabsContent>

						<TabsContent value="saved" className="grid grid-cols-2 gap-4">
							{mockPosts.saved.map((post) => (
								<PostItem key={post.id} post={post} />
							))}
						</TabsContent>
					</div>
				</Tabs>
			</CardContent>
		</Card>
	);
}
