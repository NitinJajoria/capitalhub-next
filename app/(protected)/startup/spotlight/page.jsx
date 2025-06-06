"use client";

import { Suspense, lazy, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "@/components/StartupSection/Spotlight/PageHeader.jsx";
import TabNavigation from "@/components/StartupSection/Spotlight/TabNavigation.jsx";
import ActionButtons from "@/components/StartupSection/Spotlight/ActionButtons.jsx";
import SeasonSelector from "@/components/StartupSection/Spotlight/SeasonSelector.jsx";
import LoadingSpinner from "@/components/ui/LoadingSpinner.jsx";
import FilterComponent from "@/components/StartupSection/Spotlight/FilterComponent.jsx";
import HorizontalLineWithText from "@/components/StartupSection/Spotlight/HorizontalLineWithText";

// Lazy loaded components for code splitting
// const IdeaStageContent = lazy(() =>
// 	import("@/components/StartupSection/Spotlight/IdeaStageContent.jsx")
// );
// const EarlyStageContent = lazy(() =>
// 	import("@/components/StartupSection/Spotlight/EarlyStageContent.jsx")
// );
// const GrowthStageContent = lazy(() =>
// 	import("@/components/StartupSection/Spotlight/GrowthStageContent.jsx")
// );

const ActiveStageContent = lazy(() =>
	import("@/components/StartupSection/Spotlight/ActiveStageContent.jsx")
);

const ProductsList = lazy(() =>
	import("@/components/StartupSection/Spotlight/ProductsList.jsx")
);

const ProductDetailsPopup = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/ProductDetailsPopup/ProductDetailsPopup.jsx"
	)
);

export default function Spotlight() {
	const [activeStage, setActiveStage] = useState("idea");
	const [activeSeason, setActiveSeason] = useState("1");
	const [selectedProductId, setSelectedProductId] = useState(null);

	// Sample data for the carousel images
	const activeStageImages = [
		"https://res.cloudinary.com/drjt9guif/image/upload/v1748521269/undefined/early_growth_products/q9hwf9cvlybkifbefbxs.webp",
		"https://res.cloudinary.com/drjt9guif/image/upload/v1748614720/undefined/early_growth_products/bcmcy5elx3khexlfqyzf.webp",
		"https://res.cloudinary.com/drjt9guif/image/upload/v1748612345/undefined/early_growth_products/m2zt89ja9wrwv0p7vyry.webp",
	];

	// const earlyStageImages = [
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1748614720/undefined/early_growth_products/bcmcy5elx3khexlfqyzf.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1746447610/undefined/early_growth_products/xvvn9o6fw0p6pkbmou5o.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1721205160/TheCapitalHub/posts/images/su21pj9nt0xjzc4omk3m.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1722103583/TheCapitalHub/posts/images/qvicfwpzxz1uhun1ierv.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1722505002/TheCapitalHub/posts/images/ipgge2m317naezenpkcj.webp",
	// ];

	// const growthStageImages = [
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1748612345/undefined/early_growth_products/m2zt89ja9wrwv0p7vyry.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1746447610/undefined/early_growth_products/xvvn9o6fw0p6pkbmou5o.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1721205160/TheCapitalHub/posts/images/su21pj9nt0xjzc4omk3m.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1722103583/TheCapitalHub/posts/images/qvicfwpzxz1uhun1ierv.webp",
	// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1722505002/TheCapitalHub/posts/images/ipgge2m317naezenpkcj.webp",
	// ];

	// Sample data for products

	const products = [
		{
			id: "A9X3L7B2QD",
			name: "FN65",
			description: "AI for future.",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744377084/undefined/products/iwrzlem6uxr0sktldeje.webp",
			tags: ["AI", "Finance", "AI/ML"],
			likes: 2,
			dislikes: 1,
			comments: 2,
			rank: 1,
		},
		{
			id: "Z7K8M1T4RW",
			name: "GPT",
			description: "AI for future.",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744376934/undefined/products/opy3nwksfgrimab9jgil.webp",
			tags: ["AI", "SaaS"],
			likes: 2,
			dislikes: 1,
			comments: 0,
			rank: 2,
		},
		{
			id: "J5V9P6CY0N",
			name: "Flowly",
			description: "Stay in flow, get more done.",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744714906/undefined/products/w0o6yta2drqfkeedcz7q.webp",
			tags: ["Productivity", "IOT"],
			likes: 0,
			dislikes: 0,
			comments: 1,
			rank: 3,
		},
	];

	const handleProductClick = (productId) => {
		setSelectedProductId(productId);
	};

	const handleClosePopup = () => {
		setSelectedProductId(null);
	};

	const CapitalizeFirstLetter = (string) => {
		return string.charAt(0).toUpperCase() + string.slice(1);
	};

	return (
		<>
			<div className="min-h-screen bg-linear-to-r from-[#3f8cff14] to-[#e7817514] text-white">
				<div className="container mx-auto px-4 py-8 max-w-6xl">
					{/* Header Section */}
					<PageHeader />

					{/* Tab Navigation */}
					<div className="mb-8">
						<TabNavigation
							activeTab={activeStage}
							setActiveTab={setActiveStage}
						/>
					</div>

					{/* Tab content based on active stage */}
					<AnimatePresence mode="wait">
						<motion.div
							key={activeStage}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -20 }}
							transition={{ duration: 0.3 }}
							className="mb-12"
						>
							<Suspense fallback={<LoadingSpinner />}>
								{activeStage === "idea" && (
									<ActiveStageContent image={activeStageImages[0]} />
								)}
								{activeStage === "early" && (
									<ActiveStageContent image={activeStageImages[1]} />
								)}
								{activeStage === "growth" && (
									<ActiveStageContent image={activeStageImages[2]} />
								)}
							</Suspense>
						</motion.div>
					</AnimatePresence>

					{/* Action Buttons */}
					<div className="my-8 flex flex-col sm:flex-row justify-center gap-4">
						<ActionButtons />
					</div>

					{/* Season Selector */}
					<SeasonSelector
						activeSeason={activeSeason}
						setActiveSeason={setActiveSeason}
					/>

					{/* Top 3 Products List */}
					<div className="mt-8">
						<h2 className="text-center text-2xl font-bold mb-6">
							Top 3 Products/Ideas from the{" "}
							<span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-orange-400">
								Season {activeSeason}
							</span>
						</h2>
						<Suspense fallback={<LoadingSpinner />}>
							<ProductsList
								products={products}
								onProductClick={handleProductClick}
							/>
						</Suspense>
					</div>

					{/* Filters and search for all products */}
					<FilterComponent
						products={products}
						onProductClick={handleProductClick}
					/>

					{/* End of products indicator */}
					<HorizontalLineWithText />
				</div>
			</div>
			{/* Product Details Popup */}
			<ProductDetailsPopup
				isOpen={selectedProductId !== null}
				onClose={handleClosePopup}
				productId={selectedProductId}
			/>
		</>
	);
}
