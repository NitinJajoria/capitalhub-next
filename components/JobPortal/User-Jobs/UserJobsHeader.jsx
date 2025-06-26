"use client";

import Link from "next/link";
import { Plus, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function UserJobsHeader() {
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";
	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-4">
					<div className={`p-3 rounded-lg ${highlightBgClass}/20`}>
						<Briefcase className={`w-8 h-8 ${highlightColorClass}`} />
					</div>
					<div>
						<h1 className="text-3xl font-bold">My Jobs Portal</h1>
						<p className="mt-1">
							Manage your job listings and saved opportunities
						</p>
					</div>
				</div>

				<Link href="/startup/job-portal/add-job">
					<Button
						className={`${highlightBgClass} ${highlightHoverClass} cursor-pointer`}
					>
						<Plus className="w-4 h-4 mr-2" />
						Add New Job Listing
					</Button>
				</Link>
			</div>
		</div>
	);
}
