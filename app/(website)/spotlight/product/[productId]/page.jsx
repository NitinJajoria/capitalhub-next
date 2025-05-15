"use client";

import React from "react";
import { useState, useEffect, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LoadingSpinner from "@/components/ui/LoadingSpinner.jsx";

// Lazy loaded components for code splitting
const ProductHeader = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/ProductDetailsPopup/ProductHeader.jsx"
	)
);
const ProductContent = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/ProductDetailsPopup/ProductContent.jsx"
	)
);
const ProductComments = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/ProductDetailsPopup/ProductComments.jsx"
	)
);

export default function ProductPage({ params }) {
	const { productId } = React.use(params);
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [activeTab, setActiveTab] = useState("about");
	const [commentsVisible, setCommentsVisible] = useState(false);

	// Fetch product data
	useEffect(() => {
		if (productId) {
			setLoading(true);
			setError(null);

			// Simulate API call with timeout
			setTimeout(() => {
				// This would be replaced with your actual API call
				import("@/constants/SpotlightProductsData.js")
					.then((module) => {
						const productData = module.default.find((p) => p.id === productId);
						if (productData) {
							setProduct(productData);
							setLoading(false);
						} else {
							setError("Product not found");
							setLoading(false);
						}
					})
					.catch((err) => {
						console.error("Error fetching product data:", err);
						setError("Failed to load product data");
						setLoading(false);
					});
			}, 500);
		}
	}, [productId]);

	// Handle upvote
	const handleUpvote = () => {
		if (!product) return;

		setProduct((prev) => ({
			...prev,
			votes: {
				...prev.votes,
				upvotes: prev.votes.upvotes + 1,
				userVoted: "up",
			},
		}));
	};

	// Handle downvote
	const handleDownvote = () => {
		if (!product) return;

		setProduct((prev) => ({
			...prev,
			votes: {
				...prev.votes,
				downvotes: prev.votes.downvotes + 1,
				userVoted: "down",
			},
		}));
	};

	// Handle share
	const handleShare = () => {
		if (!product) return;

		setProduct((prev) => ({
			...prev,
			shares: prev.shares + 1,
		}));
	};

	// Handle comment added
	const handleCommentAdded = (newComment) => {
		if (!product) return;

		setProduct((prev) => ({
			...prev,
			comments: [newComment, ...prev.comments],
			commentCount: prev.commentCount + 1,
		}));
	};

	// Handle scroll to comments
	const scrollToComments = () => {
		setCommentsVisible(true);
		setActiveTab("comments");

		// Wait for the tab to become visible before scrolling
		setTimeout(() => {
			const commentsSection = document.getElementById(
				"product-comments-section"
			);
			if (commentsSection) {
				commentsSection.scrollIntoView({ behavior: "smooth" });
			}
		}, 100);
	};

	return (
		<div className="py-8 pt-22 px-6 md:px-12">
			<div className="w-full bg-[#121212] rounded-lg shadow-xl">
				{loading ? (
					<div className="flex items-center justify-center h-96">
						<LoadingSpinner />
					</div>
				) : error ? (
					<div className="flex flex-col items-center justify-center h-96 p-6 text-center">
						<h3 className="text-xl font-bold text-red-500 mb-2">Error</h3>
						<p className="text-gray-400 mb-4">{error}</p>
					</div>
				) : product ? (
					<div className="flex flex-col">
						{/* Product Header with metrics */}
						<Suspense
							fallback={<div className="h-32 bg-gray-800 animate-pulse"></div>}
						>
							<ProductHeader
								product={product}
								onUpvote={handleUpvote}
								onDownvote={handleDownvote}
								onShare={handleShare}
							/>
						</Suspense>

						{/* Tab Navigation */}
						<div className="border-b border-gray-800 px-6">
							<div className="flex space-x-4 -mb-px">
								<button
									className={`py-3 px-1 border-b-2 font-medium text-sm ${
										activeTab === "about"
											? "border-orange-500 text-orange-500"
											: "border-transparent text-gray-400 hover:text-gray-300"
									}`}
									onClick={() => setActiveTab("about")}
								>
									About
								</button>
								<button
									className={`py-3 px-1 border-b-2 font-medium text-sm ${
										activeTab === "comments"
											? "border-orange-500 text-orange-500"
											: "border-transparent text-gray-400 hover:text-gray-300"
									}`}
									onClick={() => {
										setActiveTab("comments");
										setCommentsVisible(true);
									}}
								>
									Comments ({product.commentCount})
								</button>
							</div>
						</div>

						{/* Tab Content */}
						<div className="p-6">
							<AnimatePresence mode="wait">
								{activeTab === "about" && (
									<motion.div
										key="about"
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -10 }}
										transition={{ duration: 0.2 }}
									>
										<Suspense fallback={<LoadingSpinner />}>
											<ProductContent
												product={product}
												onScrollToComments={scrollToComments}
											/>
										</Suspense>
									</motion.div>
								)}

								{activeTab === "comments" && (
									<motion.div
										key="comments"
										id="product-comments-section"
										initial={{ opacity: 0, y: 10 }}
										animate={{ opacity: 1, y: 0 }}
										exit={{ opacity: 0, y: -10 }}
										transition={{ duration: 0.2 }}
									>
										<Suspense fallback={<LoadingSpinner />}>
											<ProductComments
												product={product}
												onCommentAdded={handleCommentAdded}
											/>
										</Suspense>
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					</div>
				) : (
					<div className="flex items-center justify-center h-96">
						<p className="text-gray-400">No product data available</p>
					</div>
				)}
			</div>
		</div>
	);
}
