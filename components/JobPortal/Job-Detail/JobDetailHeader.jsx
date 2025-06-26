"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function JobDetailHeader({ job, isLoading }) {
	if (isLoading) {
		return (
			<div className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm rounded-lg p-6 border">
				<div className="animate-pulse">
					<div className="h-6 bg-[var(--background-secondary)] rounded w-20 mb-4" />
					<div className="flex items-start gap-4">
						<div className="w-16 h-16 bg-[var(--background-secondary)] rounded-lg" />
						<div className="flex-1 space-y-3">
							<div className="h-8 bg-[var(--background-secondary)] rounded w-64" />
							<div className="h-6 bg-[var(--background-secondary)] rounded w-48" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-32" />
						</div>
					</div>
				</div>
			</div>
		);
	}

	if (!job) return null;

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<Link href="/job-portal">
				<Button
					variant="ghost"
					className="mb-4 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
				>
					<ArrowLeft className="w-4 h-4 mr-2" />
					Back to Jobs
				</Button>
			</Link>

			<div className="flex items-start gap-4">
				<Avatar className="w-16 h-16">
					<AvatarImage src={job.logo || "/placeholder.svg"} />
					<AvatarFallback className="bg-[var(--background-secondary)] text-xl">
						{job.company?.charAt(0)}
					</AvatarFallback>
				</Avatar>

				<div className="flex-1">
					<h1 className="text-3xl font-bold mb-2">{job.title}</h1>
					<h2 className="text-xl mb-2">{job.company}</h2>
					<div className="flex items-center gap-4 text-sm">
						<span>{job.sector}</span>
						<span>•</span>
						<span>{job.employees} Employees</span>
					</div>
				</div>
			</div>
		</div>
	);
}
