"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Search, ThumbsUp, ThumbsDown, MessageSquare } from "lucide-react";
import ActionButtons from "@/components/StartupSection/Spotlight/ActionButtons.jsx";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import ProductCard from "@/components/StartupSection/Spotlight/ProductCard.jsx";
import ProductList from "@/components/StartupSection/Spotlight/ProductsList.jsx";

export default function ProductFilter({ products, onProductClick }) {
	const [activeFilter, setActiveFilter] = useState("All");
	const [activeStageFilter, setActiveStageFilter] = useState("All");
	const [searchTerm, setSearchTerm] = useState("");
	const [sortBy, setSortBy] = useState("Newest");

	const stageFilters = ["All", "Idea", "Early", "Growth"];
	const categoryFilters = [
		"All",
		"AI/ML",
		"SaaS",
		"IOT",
		"Fintech",
		"Edtech",
		"AI",
		"Finance",
		"Productivity",
	];

	const sortOptions = [
		{ id: "Newest", label: "Newest", icon: "⚡" },
		{ id: "MostLiked", label: "Most Liked", icon: "👍" },
		{ id: "MostComments", label: "Most Comments", icon: "💬" },
	];

	const filteredProducts = useMemo(() => {
		let result = [...products];

		// Stage filter
		if (activeStageFilter !== "All") {
			result = result.filter((product) => product.stage === activeStageFilter);
		}

		// Category filter
		if (activeFilter !== "All") {
			result = result.filter((product) => product.tags.includes(activeFilter));
		}

		// Search filter
		if (searchTerm) {
			const searchTermLower = searchTerm.toLowerCase();
			result = result.filter(
				(product) =>
					product.name.toLowerCase().includes(searchTermLower) ||
					product.description.toLowerCase().includes(searchTermLower) ||
					product.tags.some((tag) =>
						tag.toLowerCase().includes(searchTermLower)
					)
			);
		}

		// Sort products
		switch (sortBy) {
			case "MostLiked":
				return result.sort((a, b) => b.likes - a.likes);
			case "MostComments":
				return result.sort((a, b) => b.comments - a.comments);
			default: // Newest
				return result.sort((a, b) => b.id - a.id);
		}
	}, [products, activeFilter, activeStageFilter, searchTerm, sortBy]);

	return (
		<div className="my-10">
			<div className="flex flex-col md:flex-row gap-4 justify-between items-center pb-5 border-b border-gray-800">
				<div className="flex space-x-2 overflow-x-auto">
					{stageFilters.map((filter) => (
						<motion.button
							key={filter}
							onClick={() => setActiveStageFilter(filter)}
							className={cn(
								"px-4 py-2 rounded-full text-sm font-medium transition-all flex-shrink-0",
								activeStageFilter === filter
									? "bg-gradient-to-r from-orange-600 to-orange-500 text-white"
									: "text-gray-300 hover:bg-gray-700"
							)}
							whileTap={{ scale: 0.95 }}
						>
							{filter}
						</motion.button>
					))}
				</div>

				{/* Action Buttons */}
				<div className="flex space-x-4">
					<ActionButtons />
				</div>
			</div>

			<div className="space-y-4 mt-5 mb-10">
				{/* Category Filters */}
				<div className="flex space-x-2 overflow-x-auto">
					{categoryFilters.map((filter) => (
						<motion.button
							key={filter}
							onClick={() => setActiveFilter(filter)}
							className={cn(
								"px-4 py-2 rounded-full text-sm font-medium transition-all flex-shrink-0",
								activeFilter === filter
									? "bg-gradient-to-r from-orange-600 to-orange-500 text-white"
									: "bg-gray-800 text-gray-300 hover:bg-gray-700"
							)}
							whileTap={{ scale: 0.95 }}
						>
							{filter}
						</motion.button>
					))}
				</div>

				{/* Sorting and Search */}
				<div className="flex flex-col md:flex-row gap-4 justify-between items-center">
					{/* Sort By */}
					<div className="flex flex-wrap gap-2 items-center  overflow-x-auto">
						<span className="text-white w-full md:w-auto">Sort By:</span>

						{sortOptions.map((option) => (
							<motion.button
								key={option.id}
								onClick={() => setSortBy(option.id)}
								className={cn(
									"px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center space-x-1",
									sortBy === option.id
										? "bg-amber-900 text-white"
										: "bg-gray-800 text-gray-300 hover:bg-gray-700"
								)}
								whileTap={{ scale: 0.95 }}
							>
								<span>{option.icon}</span>
								<span>{option.label}</span>
							</motion.button>
						))}
					</div>

					{/* Search */}
					<div className="relative flex-grow w-full md:max-w-xs">
						<input
							type="text"
							placeholder="Search products"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full px-4 py-2 rounded-full bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
						/>
						<Search
							className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
							size={20}
						/>
					</div>
				</div>
			</div>

			<h2 className="text-2xl font-bold mb-5">
				{filteredProducts.length} Product
				{filteredProducts.length !== 1 ? "s" : ""}
			</h2>

			{filteredProducts.length === 0 ? (
				<div className="text-center text-gray-500 py-10">
					No products found matching your filters.
				</div>
			) : (
				<div className="space-y-4">
					{/* {filteredProducts.map((product, index) => (
						<motion.div
							key={product.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.3, delay: index * 0.1 }}
							className="bg-gray-800/50 rounded-lg p-4 relative cursor-pointer"
							onClick={() => onProductClick(product.id)}
						>
							<div className="flex items-center lg:items-start">
							
								<div className="w-20 h-20 bg-gray-700 rounded-lg overflow-hidden mr-4 flex-shrink-0">
									<img
										src={product.logo || "/placeholder.svg"}
										alt={`${product.name} logo`}
										className="w-full h-full object-cover"
									/>
								</div>

								
								<div className="flex-1">
									<h3 className="text-xl font-bold">{product.name}</h3>
									<p className="text-gray-300 text-sm">{product.description}</p>


									<div className="flex flex-wrap gap-2 mt-2">
									
										{product.tags.map((tag) => (
											<Badge
												key={tag}
												// variant="outline"
												className="text-gray-300 bg-gray-800 hover:bg-gray-700"
											>
												{tag}
											</Badge>
										))}
									</div>
								</div>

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
					))} */}

					<ProductList products={filteredProducts} onProductClick={onProductClick} />
				</div>
			)}
		</div>
	);
}
