import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Card,
	CardContent,
	CardDescription,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building, ChevronRight, Eye, EyeOff, Loader } from "lucide-react";

// Mock data for demonstration
const mockPosts = [
	{
		_id: "1",
		description:
			"Excited to announce our latest product milestone! We've successfully launched our new AI-powered analytics dashboard that helps businesses make data-driven decisions. The response from our beta users has been overwhelmingly positive, with 95% reporting improved efficiency in their workflow. This marks a significant step forward in our mission to democratize business intelligence.",
		firstName: "Sarah",
		lastName: "Johnson",
		designation: "CEO & Co-founder",
		profilePicture:
			"https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
		image:
			"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop",
		video: null,
		createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
		likes: 24,
		company: "TechFlow Solutions",
	},
	{
		_id: "2",
		description:
			"Team update: We're thrilled to welcome 5 new talented engineers to our growing team! Our engineering department has doubled in size over the past quarter, allowing us to accelerate our product development roadmap. Welcome aboard!",
		firstName: "Michael",
		lastName: "Chen",
		designation: "CTO",
		profilePicture:
			"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
		image: null,
		video: null,
		createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
		likes: 18,
		company: "TechFlow Solutions",
	},
	{
		_id: "3",
		description:
			"Funding milestone achieved! 🎉 We're proud to announce the completion of our Series A funding round, raising $2.5M to fuel our expansion plans. Special thanks to our investors who believe in our vision.",
		firstName: "Emily",
		lastName: "Rodriguez",
		designation: "CFO",
		profilePicture:
			"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
		image:
			"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=300&fit=crop",
		video: null,
		createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
		likes: 42,
		company: "TechFlow Solutions",
	},
];

// Animation variants for reusability
const cardVariants = {
	hidden: { opacity: 0, x: 50 },
	visible: (index) => ({
		opacity: 1,
		x: 0,
		transition: {
			duration: 0.5,
			delay: index * 0.1,
			type: "spring",
			stiffness: 100,
		},
	}),
	exit: { opacity: 0, x: -50 },
};

const contentVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: (delay) => ({
		opacity: 1,
		y: 0,
		transition: { delay },
	}),
};

const mediaVariants = {
	hidden: { opacity: 0, scale: 0.9 },
	visible: (delay) => ({
		opacity: 1,
		scale: 1,
		transition: { delay },
	}),
};

// Optimized PostCard component
const PostCard = React.memo(
	({ post, index, expandedPosts, onToggleExpanded }) => {
		const isExpanded = expandedPosts.has(post._id);

		const renderDescription = useCallback(() => {
			const words = post.description.split(" ");
			const shortDescription = words.slice(0, 20).join(" ");

			if (words.length <= 20) {
				return <p className="leading-relaxed">{post.description}</p>;
			}

			return (
				<div className="leading-relaxed">
					<p className="">
						{isExpanded ? post.description : `${shortDescription}...`}
					</p>
					<Button
						variant="ghost"
						size="sm"
						onClick={() => onToggleExpanded(post._id)}
						className="mt-2 p-0 h-auto text-orange-600 hover:text-orange-700 font-medium"
					>
						{isExpanded ? (
							<>
								<EyeOff className="w-4 h-4 mr-1" />
								Show Less
							</>
						) : (
							<>
								<Eye className="w-4 h-4 mr-1" />
								Read More
							</>
						)}
					</Button>
				</div>
			);
		}, [post.description, isExpanded, onToggleExpanded, post._id]);

		return (
			<motion.div
				key={post._id}
				custom={index}
				variants={cardVariants}
				initial="hidden"
				animate="visible"
				exit="exit"
				className="snap-start"
			>
				<Card className="min-w-[400px] max-w-[500px] hover:shadow-xl transition-all duration-300 backdrop-blur-sm shadow-lg bg-[var(--background-primary)] border-white/20 border-l-4 border-l-orange-500 flex-1">
					<CardContent className="space-y-4 p-6 flex-1">
						<motion.div
							custom={0.2 + index * 0.1}
							variants={contentVariants}
							initial="hidden"
							animate="visible"
						>
							{renderDescription()}
						</motion.div>

						{post.image && (
							<motion.div
								custom={0.3 + index * 0.1}
								variants={mediaVariants}
								initial="hidden"
								animate="visible"
								className="overflow-hidden rounded-lg"
							>
								<img
									src={post.image}
									alt="Post content"
									className="w-full max-h-64 object-cover hover:scale-105 transition-transform duration-300"
									loading="lazy"
								/>
							</motion.div>
						)}

						{post.video && (
							<motion.div
								custom={0.3 + index * 0.1}
								variants={mediaVariants}
								initial="hidden"
								animate="visible"
								className="overflow-hidden rounded-lg"
							>
								<video
									controls
									className="w-full max-h-64 object-cover"
									preload="metadata"
								>
									<source src={post.video} type="video/mp4" />
									Your browser does not support the video tag.
								</video>
							</motion.div>
						)}

						<motion.div
							custom={0.4 + index * 0.1}
							variants={contentVariants}
							initial="hidden"
							animate="visible"
							className="flex items-center justify-between pt-2 border-t border-white/20"
						>
							<div className="flex items-center space-x-2">
								<Badge
									variant="secondary"
									className="bg-orange-100 text-orange-700 hover:bg-orange-200"
								>
									{post.likes} likes
								</Badge>
								<span className="text-xs text-gray-500">
									{new Date(post.createdAt).toLocaleDateString()}
								</span>
							</div>

							<Button
								variant="ghost"
								size="sm"
								className="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
							>
								View Details
								<ChevronRight className="w-4 h-4 ml-1" />
							</Button>
						</motion.div>
					</CardContent>
				</Card>
			</motion.div>
		);
	}
);

PostCard.displayName = "PostCard";

// Loading component
const LoadingScreen = React.memo(() => (
	<div className="min-h-[400px] flex items-center justify-center">
		<motion.div
			initial={{ opacity: 0, scale: 0.8 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.5 }}
			className="text-center"
		>
			<Loader className="h-12 w-12 text-orange-400 animate-spin mx-auto mb-4" />
			<p className="text-gray-700 text-lg">Loading Company Updates...</p>
		</motion.div>
	</div>
));

LoadingScreen.displayName = "LoadingScreen";

// Empty state component
const EmptyState = React.memo(({ selectedMonth }) => (
	<motion.div
		initial={{ opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
		className="flex items-center justify-center w-full"
	>
		<Card className="w-full max-w-md text-center border-dashed border-2 border-orange-300 bg-white backdrop-blur-sm shadow-lg">
			<CardContent className="pt-6">
				<div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
					<Building className="w-8 h-8 text-orange-500" />
				</div>
				<CardTitle className="text-xl mb-2 text-gray-900">
					No Company Updates
				</CardTitle>
				<CardDescription className="text-gray-600">
					{selectedMonth
						? "No updates found for the selected month."
						: "There are no company updates to display at the moment."}
				</CardDescription>
			</CardContent>
		</Card>
	</motion.div>
));

EmptyState.displayName = "EmptyState";

const CompanyUpdates = ({ userId, newPost, selectedMonth }) => {
	const [allPosts, setAllPosts] = useState(mockPosts);
	const [loading, setLoading] = useState(false);
	const [expandedPosts, setExpandedPosts] = useState(new Set());

	// Simulate loading effect on mount
	useEffect(() => {
		setLoading(true);
		const timer = setTimeout(() => {
			setLoading(false);
		}, 1000);
		return () => clearTimeout(timer);
	}, []);

	// Handle new post addition
	useEffect(() => {
		if (newPost) {
			setAllPosts((prevPosts) => [newPost, ...prevPosts]);
		}
	}, [newPost]);

	// Filter posts by selected month if provided
	const filteredPosts = useMemo(() => {
		if (!selectedMonth || !allPosts) return allPosts || [];

		return allPosts.filter((post) => {
			const postDate = new Date(post.createdAt);
			const postMonth = postDate.getMonth();
			const postYear = postDate.getFullYear();

			// Assuming selectedMonth is in format "YYYY-MM" or similar
			const [selectedYear, selectedMonthIndex] = selectedMonth
				.split("-")
				.map(Number);
			return postYear === selectedYear && postMonth === selectedMonthIndex - 1;
		});
	}, [allPosts, selectedMonth]);

	const handleToggleExpanded = useCallback((postId) => {
		setExpandedPosts((prev) => {
			const newExpanded = new Set(prev);
			if (newExpanded.has(postId)) {
				newExpanded.delete(postId);
			} else {
				newExpanded.add(postId);
			}
			return newExpanded;
		});
	}, []);

	if (loading) {
		return <LoadingScreen />;
	}

	return (
		<div className="w-full p-8">
			<motion.div
				initial={{ opacity: 0, y: -30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				className="mb-6 w-full"
			>
				<h1 className="text-3xl text-left font-bold">Company Updates</h1>
				{selectedMonth && (
					<p className="text-gray-600 mt-2">
						Showing updates for{" "}
						{new Date(selectedMonth).toLocaleDateString("en-US", {
							month: "long",
							year: "numeric",
						})}
					</p>
				)}
			</motion.div>

			<div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
				<AnimatePresence mode="wait">
					{filteredPosts && filteredPosts.length > 0 ? (
						filteredPosts.map((post, index) => (
							<PostCard
								key={post._id}
								post={post}
								index={index}
								expandedPosts={expandedPosts}
								onToggleExpanded={handleToggleExpanded}
							/>
						))
					) : (
						<EmptyState selectedMonth={selectedMonth} />
					)}
				</AnimatePresence>
			</div>
		</div>
	);
};

export default CompanyUpdates;
