"use client";

import { Button } from "@/components/ui/button";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function UserJobsTabs({ activeTab, onTabChange }) {
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";

	const tabs = [
		{ id: "myJobs", label: "My Jobs", count: 5 },
		{ id: "savedJobs", label: "Saved Jobs", count: 4 },
	];

	return (
		<div className="max-w-xl bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg">
			<div className="flex">
				{tabs.map((tab) => (
					<Button
						key={tab.id}
						onClick={() => onTabChange(tab.id)}
						variant="ghost"
						className={`flex-1 rounded-none first:rounded-l-lg last:rounded-r-lg py-4 ${
							activeTab === tab.id
								? `${highlightBgClass} hover:${highlightBgClass.replace(
										"bg-",
										"hover:bg-"
								  )} cursor-pointer`
								: "hover:bg-[var(--background-secondary)] cursor-pointer"
						}`}
					>
						{tab.label}
						<span className="ml-2 px-2 py-1 text-xs bg-[var(--background-tertiary)] rounded-full">
							{tab.count}
						</span>
					</Button>
				))}
			</div>
		</div>
	);
}
