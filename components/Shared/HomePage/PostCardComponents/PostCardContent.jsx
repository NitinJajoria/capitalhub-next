"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { DialogTitle, Dialog, DialogContent } from "@/components/ui/dialog";
import ImageCarousel from "./ImageCarousel";
import PollContent from "./PollContent";
import PostCardMetrics from "./PostCardMetrics";
import { File } from "lucide-react";

export default function PostCardContent({
	post,
	readinessUpdate,
	tractionUpdate,
	pageTheme = "startup",
}) {
	const [selectedImage, setSelectedImage] = useState(null);

	const handleImageClick = (index) => {
		setSelectedImage(index);
	};

	const handleCloseImageView = () => {
		setSelectedImage(null);
	};

	return (
		<motion.div
			className="px-4"
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, delay: 0.1 }}
		>
			{/* Text content */}
			{post.description && (
				<div
					className="text-sm mb-4"
					dangerouslySetInnerHTML={{ __html: post.description }}
				/>
			)}

			{(readinessUpdate || tractionUpdate) && (
				<PostCardMetrics
					readinessUpdate={readinessUpdate}
					tractionUpdate={tractionUpdate}
				/>
			)}

			{/* Images */}
			{post.image.length > 0 && (
				<div className="mb-4 rounded-lg overflow-hidden">
					{post.image.length === 1 ? (
						<motion.img
							src={post.image[0]}
							alt="Post image"
							className="w-full rounded-lg cursor-pointer object-contain max-h-[500px]"
							onClick={() => handleImageClick(0)}
							whileHover={{ scale: 0.99 }}
							transition={{ duration: 0.2 }}
						/>
					) : (
						<ImageCarousel
							images={post.image}
							onImageClick={handleImageClick}
							pageTheme={pageTheme}
						/>
					)}
				</div>
			)}

			{/* Video */}
			{post.video && (
				<div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
					<video
						className="absolute inset-0 w-full h-full object-cover"
						controls
						src={post.video}
					/>
				</div>
			)}

			{/* Document */}
			{post.document && (
				<div className="mb-4">
					<Link
						href={post.documentUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						<div className="flex items-center gap-2">
							<File className="h-6 w-6" />
							<span className="text-sm truncate">{post.documentUrl}</span>
						</div>
					</Link>
				</div>
			)}

			{/* Poll */}
			{post.pollOptions && (
				<PollContent
					postId={post.postId}
					poll={post.pollOptions}
					pageTheme={pageTheme}
				/>
			)}

			{/* Full-screen image dialog */}
			<Dialog open={selectedImage !== null} onOpenChange={handleCloseImageView}>
				<DialogTitle className="sr-only">Full view</DialogTitle>
				<DialogContent className="max-w-screen-lg p-0 bg-transparent border-none">
					<div className="relative w-full h-full flex items-center justify-center">
						<img
							src={post.image?.[selectedImage] || "/placeholder.svg"}
							alt="Full view"
							className="max-h-[90vh] max-w-full object-contain"
						/>
					</div>
				</DialogContent>
			</Dialog>
		</motion.div>
	);
}
