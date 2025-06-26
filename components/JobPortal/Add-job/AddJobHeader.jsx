"use client";

import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function AddJobHeader() {
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<Link href="/startup/job-portal/jobs">
				<Button
					variant="ghost"
					className="mb-4 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
				>
					<ArrowLeft className="w-4 h-4 mr-2" />
					Back to My Jobs
				</Button>
			</Link>

			<div className="flex items-center gap-4">
				<div className={`p-3 rounded-lg bg-orange-600/20`}>
					<Plus className={`w-8 h-8 ${highlightColorClass}`} />
				</div>
				<div>
					<h1 className="text-3xl font-bold">Create Job Listing</h1>
					<p className="mt-1">
						Post a new job opportunity and find the perfect candidates
					</p>
				</div>
			</div>
		</div>
	);
}
