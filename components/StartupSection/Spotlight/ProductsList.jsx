"use client";

import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import FirstPlace from "@/public/Images/Startup-Spotlight/firstPlace.png";
import SecondPlace from "@/public/Images/Startup-Spotlight/secondPlace.png";
import ThirdPlace from "@/public/Images/Startup-Spotlight/thirdPlace.png";

import ProductCard from "@/components/StartupSection/Spotlight/ProductCard.jsx";

export default function ProductsList({ products, onProductClick }) {
	return (
		<div className="space-y-4">
			{products.map((product, index) => (
				<ProductCard
					key={product.id}
					product={product}
					index={index}
					onProductClick={onProductClick}
				/>
			))}
		</div>
	);
}
