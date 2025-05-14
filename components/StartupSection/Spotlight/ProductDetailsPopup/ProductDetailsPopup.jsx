"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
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

export default function ProductDetailsPopup({ isOpen, onClose, productId }) {
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [activeTab, setActiveTab] = useState("about");
	const [commentsVisible, setCommentsVisible] = useState(false);

	// Fetch product data
	useEffect(() => {
		if (isOpen && productId) {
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
	}, [isOpen, productId]);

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

	// Close on escape key
	useEffect(() => {
		const handleEscKey = (e) => {
			if (e.key === "Escape") {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleEscKey);
		}

		return () => {
			document.removeEventListener("keydown", handleEscKey);
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					onClick={onClose}
				>
					<motion.div
						className="relative w-full max-w-[95%] max-h-[90vh] overflow-y-auto bg-[#121212] rounded-lg shadow-xl m-4"
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.9, opacity: 0 }}
						transition={{ type: "spring", damping: 25, stiffness: 300 }}
						onClick={(e) => e.stopPropagation()}
					>
						{/* Close button */}
						<Button
							variant="ghost"
							size="icon"
							className="absolute top-4 right-4 z-10 bg-black/20 hover:bg-black/40 text-white rounded-full"
							onClick={onClose}
						>
							<X className="h-5 w-5" />
							<span className="sr-only">Close</span>
						</Button>

						{loading ? (
							<div className="flex items-center justify-center h-96">
								<LoadingSpinner />
							</div>
						) : error ? (
							<div className="flex flex-col items-center justify-center h-96 p-6 text-center">
								<h3 className="text-xl font-bold text-red-500 mb-2">Error</h3>
								<p className="text-gray-400 mb-4">{error}</p>
								<Button onClick={onClose}>Close</Button>
							</div>
						) : product ? (
							<div className="flex flex-col">
								{/* Product Header with metrics */}
								<Suspense
									fallback={
										<div className="h-32 bg-gray-800 animate-pulse"></div>
									}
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
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
