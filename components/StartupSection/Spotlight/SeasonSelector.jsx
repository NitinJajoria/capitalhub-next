"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function SeasonSelector({ activeSeason, setActiveSeason }) {
	const [showLeftArrow, setShowLeftArrow] = useState(false);
	const [showRightArrow, setShowRightArrow] = useState(true);
	const scrollContainerRef = useRef(null);

	const seasones = [
		{ id: "january", label: "Season January '25" },
		{ id: "february", label: "Season February '25" },
		{ id: "march", label: "Season March '25" },
		{ id: "april", label: "Season April '25" },
		{ id: "may", label: "Season May '25" },
		{ id: "june", label: "Season June '25" },
		{ id: "july", label: "Season July '25" },
		{ id: "august", label: "Season August '25" },
		{ id: "september", label: "Season September '25" },
		{ id: "october", label: "Season October '25" },
		{ id: "november", label: "Season November '25" },
		{ id: "december", label: "Season December '25" },
	];

	const seasons = [
		{ id: "1", label: "Season 1" },
		{ id: "2", label: "Season 2" },
		{ id: "3", label: "Season 3" },
		{ id: "4", label: "Season 4" },
		{ id: "5", label: "Season 5" },
		{ id: "6", label: "Season 6" },
		// { id: "7", label: "Season 7" },
		// { id: "8", label: "Season 8" },
		// { id: "9", label: "Season 9" },
		// { id: "10", label: "Season 10" },
		// { id: "11", label: "Season 11" },
		// { id: "12", label: "Season 12" },
	];

	const handleScroll = () => {
		if (scrollContainerRef.current) {
			const { scrollLeft, scrollWidth, clientWidth } =
				scrollContainerRef.current;
			setShowLeftArrow(scrollLeft > 0);
			setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
		}
	};

	const scrollLeft = () => {
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollBy({ left: -200, behavior: "smooth" });
		}
	};

	const scrollRight = () => {
		if (scrollContainerRef.current) {
			scrollContainerRef.current.scrollBy({ left: 200, behavior: "smooth" });
		}
	};

	useEffect(() => {
		const container = scrollContainerRef.current;
		if (container) {
			container.addEventListener("scroll", handleScroll);
			// Initial check
			handleScroll();

			return () => {
				container.removeEventListener("scroll", handleScroll);
			};
		}
	}, []);

	return (
		<div className="relative mt-8 flex items-center justify-center">
			{showLeftArrow && (
				<Button
					variant="ghost"
					size="icon"
					className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gray-800/80 text-white rounded-full"
					onClick={scrollLeft}
				>
					<ChevronLeft className="h-5 w-5" />
				</Button>
			)}

			<div
				ref={scrollContainerRef}
				className="flex space-x-4 overflow-x-auto py-2 px-2 scrollbar-hide w-fit max-w-[1000px]"
				style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
			>
				{seasons.map((season) => (
					<motion.button
						key={season.id}
						onClick={() => setActiveSeason(season.id)}
						className={cn(
							"h-10 px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all",
							activeSeason === season.id
								? "bg-orange-500 text-white"
								: "bg-gray-800 text-gray-300 hover:bg-gray-700"
						)}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						{season.label}
					</motion.button>
				))}
			</div>

			{showRightArrow && (
				<Button
					variant="ghost"
					size="icon"
					className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-800/80 text-white rounded-full"
					onClick={scrollRight}
				>
					<ChevronRight className="h-5 w-5" />
				</Button>
			)}
		</div>
	);
}
