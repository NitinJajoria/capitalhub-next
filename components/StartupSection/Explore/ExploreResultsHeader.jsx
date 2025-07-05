"use client";

import { motion } from "framer-motion";

export default function ExploreResultsHeader({
	currentPage,
	totalResults,
	activeTab,
	type,
	isLoading,
}) {
	const ITEMS_PER_PAGE = 10;

	const startItem = (currentPage - 1) * ITEMS_PER_PAGE + 1;
	const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalResults);

	const highlightColorClass =
		type === "investor" ? "text-lime-400" : "text-orange-400";

	const getTabDisplayName = (tab) => {
		switch (tab) {
			case "startup":
				return "Startups";
			case "investor":
				return "Investors";
			case "founder":
				return "Founders";
			case "vc":
				return "VCs";
			default:
				return tab;
		}
	};

	if (isLoading || totalResults === 0) return null;

	return (
		<motion.div
			className="bg-[var(--background-primary)] rounded-lg p-4 mb-6 border border-white/20"
			initial={{ opacity: 0, y: -10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<span className="text-gray-400">Showing</span>
					<span className={`font-semibold ${highlightColorClass}`}>
						{startItem}-{endItem}
					</span>
					<span className="text-gray-400">of</span>
					<span className={`font-semibold ${highlightColorClass}`}>
						{totalResults}
					</span>
					<span className="text-gray-400">{getTabDisplayName(activeTab)}</span>
				</div>

				<div className="text-sm text-gray-500">Page {currentPage}</div>
			</div>
		</motion.div>
	);
}
