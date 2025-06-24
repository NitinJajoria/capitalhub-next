"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCurrentSection } from "@/hooks/useCurrentSection";

const filterOptions = [
	{ value: "all", label: "All", days: null },
	{ value: "unread", label: "Unread", days: null },
	{ value: "1day", label: "Last 24 hours", days: 1 },
	{ value: "2days", label: "Last 2 days", days: 2 },
	{ value: "3days", label: "Last 3 days", days: 3 },
	{ value: "7days", label: "Last week", days: 7 },
	{ value: "10days", label: "Last 10 days", days: 10 },
	{ value: "1month", label: "Last month", days: 30 },
];

export default function NotificationsFilters({
	selectedFilter,
	onFilterChange,
	notificationCounts,
}) {
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	return (
		<div className="bg-[var(--background-primary)] backdrop-blur-sm rounded-lg p-4 border border-white/20">
			<h3 className="text-lg font-semibold mb-4">Filter by time</h3>
			<div className="flex flex-wrap gap-2">
				{filterOptions.map((option) => {
					const isSelected = selectedFilter === option.value;
					const count =
						option.value === "all"
							? null
							: notificationCounts[option.value] || 0;

					return (
						<Button
							key={option.value}
							onClick={() => onFilterChange(option.value)}
							variant={isSelected ? "default" : "outline"}
							className={`
                ${
									isSelected
										? `${highlightBgClass} ${highlightHoverClass}`
										: "border-white/20 hover:bg-[var(--background-secondary)]"
								}
                transition-all duration-200 cursor-pointer group
              `}
						>
							{option.label}
							{count !== null && count > 0 && (
								<Badge
									variant="secondary"
									className={
										isSelected
											? "bg-white text-black"
											: "bg-[var(--background-secondary)] group-hover:bg-[var(--background-tertiary)]"
									}
								>
									{count}
								</Badge>
							)}
						</Button>
					);
				})}
			</div>
		</div>
	);
}
