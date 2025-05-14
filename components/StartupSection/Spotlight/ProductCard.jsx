"use client";

import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import FirstPlace from "@/public/Images/Startup-Spotlight/firstPlace.png";
import SecondPlace from "@/public/Images/Startup-Spotlight/secondPlace.png";
import ThirdPlace from "@/public/Images/Startup-Spotlight/thirdPlace.png";

function ProductCard({ product, index, onProductClick }) {
	const ImageUrl =
		product.rank === 1
			? FirstPlace
			: product.rank === 2
			? SecondPlace
			: ThirdPlace;
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, delay: index * 0.1 }}
			className="bg-gray-800/50 rounded-lg p-4 relative cursor-pointer"
			onClick={() => onProductClick(product.id)}
		>
			{/* Rank badge */}
			{product.rank && (
				<div className="absolute -left-2 -top-2">
					<Image src={ImageUrl} alt="Rank" className="w-10 h-10" />
				</div>
			)}

			<div className="flex items-center lg:items-start">
				{/* Logo */}
				<div className="w-20 h-20 bg-gray-700 rounded-lg overflow-hidden mr-4 flex-shrink-0">
					<img
						src={product.logo || "/placeholder.svg"}
						alt={`${product.name} logo`}
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Content */}
				<div className="flex-1">
					<h3 className="text-xl font-bold">{product.name}</h3>
					<p className="text-gray-300 text-sm">{product.description}</p>

					{/* Tags */}
					<div className="flex flex-wrap gap-2 mt-2">
						{product.tags.map((tag) => (
							<Badge
								key={tag}
								// variant="outline"
								className={
									tag === "AI/ML"
										? "bg-orange-500/20 text-orange-400 border-orange-500/30"
										: "bg-gray-800 hover:bg-gray-700"
								}
							>
								{tag}
							</Badge>
						))}
					</div>
				</div>

				{/* Engagement metrics */}
				<div className="flex flex-col lg:flex-row gap-3 ml-4">
					<div className="flex items-center gap-1 bg-gray-700/50 px-3 py-1 rounded-lg">
						<ThumbsUp className="w-4 h-4" />
						<span className="text-sm">{product.likes}</span>
					</div>

					<div className="flex items-center gap-1 bg-gray-700/50 px-3 py-1 rounded-lg">
						<ThumbsDown className="w-4 h-4" />
						<span className="text-sm">{product.dislikes}</span>
					</div>

					<div className="flex items-center gap-1 bg-gray-700/50 px-3 py-1 rounded-lg">
						<MessageSquare className="w-4 h-4" />
						<span className="text-sm">{product.comments}</span>
					</div>
				</div>
			</div>
		</motion.div>
	);
}

export default ProductCard;
