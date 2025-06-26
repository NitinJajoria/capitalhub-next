"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function NotificationsPagination({
	currentPage,
	totalPages,
	onPageChange,
}) {
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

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

	return (
		<div className="flex items-center justify-center gap-2">
			<Button
				variant="outline"
				size="sm"
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}
				className="border-white/20 hover:bg-[var(--background-primary)] cursor-pointer"
			>
				<ChevronLeft className="w-4 h-4" />
			</Button>

			{getPageNumbers().map((page, index) => (
				<Button
					key={index}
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
          `}
				>
					{page}
				</Button>
			))}

			<Button
				variant="outline"
				size="sm"
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}
				className="border-white/20 hover:bg-[var(--background-primary)] cursor-pointer"
			>
				<ChevronRight className="w-4 h-4" />
			</Button>
		</div>
	);
}
