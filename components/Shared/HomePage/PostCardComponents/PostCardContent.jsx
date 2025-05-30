"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DialogTitle, Dialog, DialogContent } from "@/components/ui/dialog";
import ImageCarousel from "./ImageCarousel";
import PollContent from "./PollContent";
import PostCardMetrics from "./PostCardMetrics";

export default function PostCardContent({
	content,
	images,
	poll,
	video,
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
			{/* Title if available */}
			{content?.title && (
				<h2 className="text-xl font-bold mb-2">{content.title}</h2>
			)}

			{/* Text content */}
			{content?.text && (
				<div
					className="text-sm mb-4"
					dangerouslySetInnerHTML={{ __html: content.text }}
				/>
			)}

			{(readinessUpdate || tractionUpdate) && (
				<PostCardMetrics
					readinessUpdate={readinessUpdate}
					tractionUpdate={tractionUpdate}
				/>
			)}

			{/* Images */}
			{images?.length > 0 && (
				<div className="mb-4 rounded-lg overflow-hidden">
					{images.length === 1 ? (
						<motion.img
							src={images[0]}
							alt="Post image"
							className="w-full rounded-lg cursor-pointer object-contain max-h-[500px]"
							onClick={() => handleImageClick(0)}
							whileHover={{ scale: 0.99 }}
							transition={{ duration: 0.2 }}
						/>
					) : (
						<ImageCarousel
							images={images}
							onImageClick={handleImageClick}
							pageTheme={pageTheme}
						/>
					)}
				</div>
			)}

			{/* Video */}
			{video && (
				<div className="relative aspect-video mb-4 rounded-lg overflow-hidden">
					<video
						className="absolute inset-0 w-full h-full object-cover"
						controls
						src={video}
					/>
				</div>
			)}

			{/* Poll */}
			{poll && <PollContent poll={poll} pageTheme={pageTheme} />}

			{/* Full-screen image dialog */}
			<Dialog open={selectedImage !== null} onOpenChange={handleCloseImageView}>
				<DialogTitle className="sr-only">Full view</DialogTitle>
				<DialogContent className="max-w-screen-lg p-0 bg-transparent border-none">
					<div className="relative w-full h-full flex items-center justify-center">
						<img
							src={images?.[selectedImage] || "/placeholder.svg"}
							alt="Full view"
							className="max-h-[90vh] max-w-full object-contain"
						/>
					</div>
				</DialogContent>
			</Dialog>
		</motion.div>
	);
}
