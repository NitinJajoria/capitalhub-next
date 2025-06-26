"use client";

import Link from "next/link";
import { Briefcase, Plus, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function UserJobsEmpty({ activeTab }) {
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";
	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	const isMyJobs = activeTab === "myJobs";

	return (
		<div className="text-center py-12">
			<div className="bg-[var(--background-primary)] rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
				{isMyJobs ? (
					<Briefcase className={`w-8 h-8 ${highlightColorClass}`} />
				) : (
					<Bookmark className={`w-8 h-8 ${highlightColorClass}`} />
				)}
			</div>
			<h3 className="text-lg font-semibold mb-2">
				{isMyJobs ? "No job listings yet" : "No saved jobs yet"}
			</h3>
			<p className="mb-6">
				{isMyJobs
					? "Create your first job listing to start hiring talented candidates."
					: "Start saving jobs you're interested in to keep track of opportunities."}
			</p>
			{isMyJobs && (
				<Link href="/job-portal/add-job">
					<Button className={`${highlightBgClass} ${highlightHoverClass}`}>
						<Plus className="w-4 h-4 mr-2" />
						Create Your First Job
					</Button>
				</Link>
			)}
			{!isMyJobs && (
				<Link href="/job-portal">
					<Button className={`${highlightBgClass} ${highlightHoverClass}`}>
						<Briefcase className="w-4 h-4 mr-2" />
						Browse Jobs
					</Button>
				</Link>
			)}
		</div>
	);
}
