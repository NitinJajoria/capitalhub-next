"use client";

import { Briefcase } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function JobsEmpty() {
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";

	return (
		<div className="text-center py-12">
			<div className="bg-[var(--background-primary)] border-white/20 backdrop:blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
				<Briefcase className={`w-8 h-8 ${highlightColorClass}`} />
			</div>
			<h3 className="text-lg font-semibold mb-2">No jobs found</h3>
			<p className="">
				Try adjusting your search criteria or filters to find more
				opportunities.
			</p>
		</div>
	);
}
