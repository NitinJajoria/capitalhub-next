"use client";

import { useState } from "react";
import Link from "next/link";
import {
	MapPin,
	Briefcase,
	DollarSign,
	Clock,
	Bookmark,
	Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { toast } from "react-hot-toast";

export default function JobCard({ job, onSave }) {
	const [isSaving, setIsSaving] = useState(false);
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";
	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";

	const handleSave = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		setIsSaving(true);
		try {
			await onSave(job.id);
			toast.success("Job saved successfully!");
		} catch (error) {
			toast.error("Failed to save job");
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<Link href={`/job-portal/job/${job.id}`}>
			<div className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm rounded-lg p-6 border transition-all duration-200 cursor-pointer group">
				<div className="flex items-start justify-between">
					<div className="flex items-start gap-4 flex-1">
						<Avatar className="w-12 h-12">
							<AvatarImage src={job.logo || "/placeholder.svg"} />
							<AvatarFallback className="bg-[var(--background-secondary)] text-lg">
								{job.company.charAt(0)}
							</AvatarFallback>
						</Avatar>

						<div className="flex-1 min-w-0">
							<div className="flex items-start justify-between">
								<div>
									<h3 className="text-lg font-semibold group-hover:text-orange-400 transition-colors">
										{job.title}
									</h3>
									<p className="font-medium">{job.company}</p>
									<div className="flex items-center gap-2 mt-1">
										{job.rating && (
											<div className="flex items-center gap-1">
												<Star className="w-4 h-4 text-yellow-400 fill-current" />
												<span className="text-sm">{job.rating}</span>
											</div>
										)}
										{job.reviews && (
											<span className="text-sm">({job.reviews} reviews)</span>
										)}
									</div>
								</div>

								<Button
									size="sm"
									variant="ghost"
									onClick={handleSave}
									disabled={isSaving}
									className="cursor-pointer"
								>
									<Bookmark
										className={`w-4 h-4 ${isSaving ? "animate-pulse" : ""}`}
									/>
								</Button>
							</div>

							<div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
								<div className="flex items-center gap-1">
									<Briefcase className="w-4 h-4" />
									<span>{job.experience}</span>
								</div>
								<div className="flex items-center gap-1">
									<DollarSign className="w-4 h-4" />
									<span>{job.salary}</span>
								</div>
								<div className="flex items-center gap-1">
									<MapPin className="w-4 h-4" />
									<span>{job.location}</span>
								</div>
								<div className="flex items-center gap-1">
									<Clock className="w-4 h-4" />
									<span>{job.postedDays} days ago</span>
								</div>
							</div>

							<p className="text-sm mt-3 line-clamp-2">
								{job.description}
							</p>

							<div className="flex flex-wrap gap-2 mt-4">
								{job.skills.slice(0, 6).map((skill, index) => (
									<Badge
										key={index}
										variant="secondary"
										className="bg-[var(--background-secondary)] text-xs"
									>
										{skill}
									</Badge>
								))}
								{job.skills.length > 6 && (
									<Badge
										variant="secondary"
										className="bg-[var(--background-secondary)] text-xs"
									>
										+{job.skills.length - 6} more
									</Badge>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</Link>
	);
}
