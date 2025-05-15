"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Globe,
	Twitter,
	Linkedin,
	Instagram,
	Tag,
	ThumbsUp,
	MessageSquare,
	ThumbsDown,
	Share2,
	Bookmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "react-hot-toast";
import ImageCarousel from "@/components/ui/ImageCarousel.jsx";
import SocialSharePopup from "@/components/Popup/SocialSharePopup.jsx";

export default function ProductContent({
	product,
	onScrollToComments,
	onUpvote,
	onDownvote,
}) {
	const [selectedImage, setSelectedImage] = useState(null);
	const [isSocialShareOpen, setIsSocialShareOpen] = useState(false);
	const [isSaved, setIsSaved] = useState(false);

	if (!product) return null;

	const { description, coreValues, founder, team, images, tags, socialLinks } =
		product;

	const handleImageClick = (index) => {
		setSelectedImage(index);
	};

	const closeImageModal = () => {
		setSelectedImage(null);
	};

	const handleSaveProduct = () => {
		const message = isSaved
			? "Product removed from your saved items"
			: "Product saved to your collection";
		setIsSaved(!isSaved);
		toast.success(message);
	};

	return (
		<div className="space-y-8">
			{/* About Section */}
			<section>
				<div className="flex justify-between">
					<div className="flex-1 mr-4">
						<h2 className="text-xl font-bold mb-4">About the Company</h2>
						<p className="text-gray-300">{description}</p>
					</div>
					<div className="flex items-start gap-2">
						{/* Action buttons */}
						<Button
							variant="ghost"
							size="sm"
							className="rounded-full bg-green-900/30 text-green-500 hover:bg-green-800/50 flex items-center px-4 py-3 cursor-pointer"
							// onClick={onUpvote}
						>
							<ThumbsUp className="h-5 w-5 mb-1" />
							<span className="text-xs">Upvote</span>
						</Button>

						<Button
							variant="ghost"
							size="sm"
							className="rounded-full bg-red-900/30 text-red-500 hover:bg-red-800/50 flex items-center px-4 py-3 cursor-pointer"
							// onClick={onDownvote}
						>
							<ThumbsDown className="h-5 w-5 mb-1" />
							<span className="text-xs">Downvote</span>
						</Button>

						<Button
							variant="ghost"
							size="sm"
							className="rounded-full bg-blue-900/30 text-blue-400 hover:bg-blue-800/50 flex items-center px-4 py-3 cursor-pointer"
							onClick={() => {
								setIsSocialShareOpen(true);
							}}
						>
							<Share2 className="h-5 w-5 mb-1" />
							<span className="text-xs">Share</span>
						</Button>

						<Button
							variant="ghost"
							size="sm"
							className={`rounded-full ${
								isSaved ? "bg-yellow-900/30 text-yellow-500" : "bg-gray-800"
							} hover:bg-gray-700 flex items-center px-4 py-3 cursor-pointer`}
							onClick={handleSaveProduct}
						>
							<Bookmark
								className="h-5 w-5 mb-1"
								fill={isSaved ? "currentColor" : "none"}
							/>
							<span className="text-xs">Save</span>
						</Button>
					</div>
				</div>
			</section>

			{/* Core Values Section */}
			<section>
				<h2 className="text-xl font-bold mb-4">Core Value Propositions</h2>
				{Array.isArray(coreValues) && coreValues.length > 0 ? (
					<ol className="space-y-4 ml-6 list-decimal">
						{coreValues.map((value, index) => (
							<motion.li
								key={index}
								initial={{ opacity: 0, x: -10 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.3, delay: index * 0.1 }}
								className="text-gray-300"
							>
								{value}
							</motion.li>
						))}
					</ol>
				) : (
					<p className="text-gray-400">No core values specified</p>
				)}
			</section>

			{/* Social Links */}
			{socialLinks && Object.values(socialLinks).some(Boolean) && (
				<section>
					<h2 className="text-xl font-bold mb-4">Connect With Us</h2>
					<div className="flex flex-wrap gap-3">
						{socialLinks.website && (
							<a
								href={socialLinks.website}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
							>
								<Globe className="h-4 w-4" />
								<span>Website</span>
							</a>
						)}
						{socialLinks.twitter && (
							<a
								href={socialLinks.twitter}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 px-4 py-2 bg-blue-900/30 text-blue-400 rounded-full hover:bg-blue-900/50 transition-colors"
							>
								<Twitter className="h-4 w-4" />
								<span>Twitter</span>
							</a>
						)}
						{socialLinks.linkedin && (
							<a
								href={socialLinks.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 px-4 py-2 bg-blue-800/30 text-blue-300 rounded-full hover:bg-blue-800/50 transition-colors"
							>
								<Linkedin className="h-4 w-4" />
								<span>LinkedIn</span>
							</a>
						)}
						{socialLinks.instagram && (
							<a
								href={socialLinks.instagram}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center gap-2 px-4 py-2 bg-purple-900/30 text-purple-300 rounded-full hover:bg-purple-900/50 transition-colors"
							>
								<Instagram className="h-4 w-4" />
								<span>Instagram</span>
							</a>
						)}
					</div>
				</section>
			)}

			{/* Tags */}
			{tags && tags.length > 0 && (
				<section>
					<div className="flex items-center gap-2 mb-2">
						<Tag className="h-4 w-4 text-gray-400" />
						<span className="text-gray-400 text-sm">Tags</span>
					</div>
					<div className="flex flex-wrap gap-2">
						{tags.map((tag, index) => (
							<Badge
								key={index}
								// variant="outline"
								className="bg-gray-800 hover:bg-gray-700"
							>
								{tag}
							</Badge>
						))}
					</div>
				</section>
			)}

			{/* Share Your Thoughts Section */}
			<section className="bg-gray-800/30 rounded-lg p-6">
				<h2 className="text-xl font-bold mb-4 text-center">
					Share Your Thoughts
				</h2>
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<Button
						className="flex items-center gap-2 bg-green-800 hover:bg-green-700 text-white"
						onClick={onScrollToComments}
					>
						<ThumbsUp className="h-4 w-4" />
						Support this Product
					</Button>
					<Button
						className="flex items-center gap-2 bg-red-800 hover:bg-red-700 text-white"
						onClick={onScrollToComments}
					>
						<ThumbsDown className="h-4 w-4" />
						Roast this Product
					</Button>
				</div>
			</section>

			{/* Team Section */}
			{team && team.length > 0 && (
				<section>
					<h2 className="text-xl font-bold mb-4">Founding Team</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{founder && (
							<motion.div
								className="bg-gray-800/30 rounded-lg p-4 flex gap-4"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.3 }}
							>
								<div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
									<img
										src={
											founder.avatar || "/placeholder.svg?height=64&width=64"
										}
										alt={founder.name}
										className="w-full h-full object-cover"
									/>
								</div>
								<div>
									<h3 className="font-semibold">{founder.name}</h3>
									<p className="text-sm text-orange-500">Founder & CEO</p>
									{founder.bio && (
										<p className="text-sm text-gray-400 mt-1">{founder.bio}</p>
									)}
									{founder.linkedin && (
										<a
											href={founder.linkedin}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-1 text-xs text-blue-400 mt-2 hover:text-blue-300"
										>
											<Linkedin className="h-3 w-3" />
											LinkedIn
										</a>
									)}
								</div>
							</motion.div>
						)}
						{team.map((member, index) => (
							<motion.div
								key={index}
								className="bg-gray-800/30 rounded-lg p-4 flex gap-4"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.3, delay: index * 0.1 }}
							>
								<div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
									<img
										src={member.avatar || "/placeholder.svg?height=64&width=64"}
										alt={member.name}
										className="w-full h-full object-cover"
									/>
								</div>
								<div>
									<h3 className="font-semibold">{member.name}</h3>
									<p className="text-sm text-orange-500">{member.role}</p>
									{member.bio && (
										<p className="text-sm text-gray-400 mt-1">{member.bio}</p>
									)}
									{member.linkedin && (
										<a
											href={member.linkedin}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center gap-1 text-xs text-blue-400 mt-2 hover:text-blue-300"
										>
											<Linkedin className="h-3 w-3" />
											LinkedIn
										</a>
									)}
								</div>
							</motion.div>
						))}
					</div>
				</section>
			)}

			{/* Product Images */}
			{images && images.length > 0 && (
				<section>
					<h2 className="text-xl font-bold mb-4">Product Images</h2>
					<ImageCarousel
						images={images}
						onImageClick={handleImageClick}
						autoplayInterval={5000}
						pageTheme="startup"
					/>
				</section>
			)}

			{/* Image Modal */}
			{selectedImage !== null && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
					onClick={closeImageModal}
				>
					<div className="relative max-w-4xl max-h-[90vh]">
						<Button
							variant="ghost"
							size="icon"
							className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full"
							onClick={closeImageModal}
						>
							<span className="text-xl">&times;</span>
						</Button>
						<img
							src={images[selectedImage] || "/placeholder.svg"}
							alt="Product"
							className="max-w-full max-h-[90vh] object-contain"
							onClick={(e) => e.stopPropagation()}
						/>
					</div>
				</div>
			)}

			{/* Social Share Popup */}
			<SocialSharePopup
				url={`${process.env.NEXT_PUBLIC_BASE_URL}/spotlight/product/${product.id}`}
				isOpen={isSocialShareOpen}
				setIsOpen={setIsSocialShareOpen}
			/>
		</div>
	);
}
