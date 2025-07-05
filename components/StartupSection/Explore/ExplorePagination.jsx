"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ExplorePagination({
	currentPage,
	totalPages,
	onPageChange,
	type,
}) {
	const highlightBgClass =
		type === "investor" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		type === "investor" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	const getPageNumbers = () => {
		const pages = [];
		const maxVisible = 5;

		if (totalPages <= maxVisible) {
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			if (currentPage <= 3) {
				for (let i = 1; i <= 4; i++) {
					pages.push(i);
				}
				pages.push("...");
				pages.push(totalPages);
			} else if (currentPage >= totalPages - 2) {
				pages.push(1);
				pages.push("...");
				for (let i = totalPages - 3; i <= totalPages; i++) {
					pages.push(i);
				}
			} else {
				pages.push(1);
				pages.push("...");
				for (let i = currentPage - 1; i <= currentPage + 1; i++) {
					pages.push(i);
				}
				pages.push("...");
				pages.push(totalPages);
			}
		}

		return pages;
	};

	if (totalPages <= 1) return null;

	return (
		<motion.div
			className="flex items-center justify-center gap-2 py-6"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
				<Button
					variant="outline"
					size="sm"
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage === 1}
					className="border-white/20 hover:bg-[var(--background-primary)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
				>
					<ChevronLeft className="w-4 h-4" />
				</Button>
			</motion.div>

			{getPageNumbers().map((page, index) => (
				<motion.div
					key={index}
					whileHover={page !== "..." ? { scale: 1.05 } : {}}
					whileTap={page !== "..." ? { scale: 0.95 } : {}}
				>
					<Button
						variant={page === currentPage ? "default" : "outline"}
						size="sm"
						onClick={() => typeof page === "number" && onPageChange(page)}
						disabled={page === "..."}
						className={`
              ${
								page === currentPage
									? `${highlightBgClass} ${highlightHoverClass} cursor-pointer`
									: "border-white/20 hover:bg-[var(--background-primary)] cursor-pointer"
							}
              ${page === "..." ? "cursor-default" : ""}
              transition-all duration-200
            `}
					>
						{page}
					</Button>
				</motion.div>
			))}

			<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
				<Button
					variant="outline"
					size="sm"
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage === totalPages}
					className="border-white/20 hover:bg-[var(--background-primary)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
				>
					<ChevronRight className="w-4 h-4" />
				</Button>
			</motion.div>
		</motion.div>
	);
}
