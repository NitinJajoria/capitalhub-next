"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bookmark, Send, DollarSign, MapPin, Clock, Users } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function JobDetailSidebar({
	job,
	isLoading,
	onApply,
	onSave,
	isApplying,
	isSaving,
}) {
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	if (isLoading) {
		return (
			<div className="space-y-4">
				<div className="bg-[var(--background-primary)] border-white/20 rounded-lg p-6 border animate-pulse">
					<div className="space-y-4">
						<div className="h-12 bg-[var(--background-secondary)] rounded" />
						<div className="h-10 bg-[var(--background-secondary)] rounded" />
						<div className="space-y-2">
							<div className="h-4 bg-[var(--background-secondary)] rounded" />
							<div className="h-4 bg-[var(--background-secondary)] rounded" />
							<div className="h-4 bg-[var(--background-secondary)] rounded" />
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (!job) return null;

	return (
		<div className="space-y-4">
			{/* Apply Section */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<div className="space-y-4">
					<Button
						onClick={onApply}
						disabled={isApplying}
						className={`w-full cursor-pointer ${highlightBgClass} ${highlightHoverClass}`}
					>
						{isApplying ? (
							<>
								<div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
								Applying...
							</>
						) : (
							<>
								<Send className="w-4 h-4 mr-2" />
								Apply Now
							</>
						)}
					</Button>

					<Button
						onClick={onSave}
						disabled={isSaving}
						variant="default"
						className="w-full bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
					>
						{isSaving ? (
							<>
								<div className="w-4 h-4 border-2 border-slate-400/20 border-t-slate-400 rounded-full animate-spin mr-2" />
								Saving...
							</>
						) : (
							<>
								<Bookmark className="w-4 h-4 mr-2" />
								Save Job
							</>
						)}
					</Button>
				</div>
			</div>

			{/* Job Stats */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h4 className="font-semibold mb-4">Job Statistics</h4>
				<div className="space-y-3">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<Clock className="w-4 h-4" />
							<span>Posted</span>
						</div>
						<span>{job.postedDays} days ago</span>
					</div>
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<DollarSign className="w-4 h-4" />
							<span>Salary</span>
						</div>
						<span>{job.salary}</span>
					</div>
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<Users className="w-4 h-4" />
							<span>Applicants</span>
						</div>
						<span>{Math.floor(Math.random() * 100) + 10}</span>
					</div>
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<MapPin className="w-4 h-4" />
							<span>Location</span>
						</div>
						<span>{job.location}</span>
					</div>
				</div>
			</div>

			{/* Job Type */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h4 className="font-semibold mb-4">Job Type</h4>
				<div className="space-x-2">
					<Badge
						variant="secondary"
						className="bg-[var(--background-secondary)]"
					>
						{job.employmentType}
					</Badge>
					<Badge
						variant="secondary"
						className="bg-[var(--background-secondary)]"
					>
						{job.workMode}
					</Badge>
				</div>
			</div>

			{/* Similar Jobs */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h4 className="font-semibold mb-4">Similar Jobs</h4>
				<div className="space-y-3">
					{Array.from({ length: 3 }).map((_, index) => (
						<div
							key={index}
							className="p-3 bg-[var(--background-secondary)] rounded-lg"
						>
							<h5 className="text-sm font-medium">Frontend Developer</h5>
							<p className="text-xs">Tech Corp • Bangalore</p>
							<p className="text-xs mt-1">10-15 LPA</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
