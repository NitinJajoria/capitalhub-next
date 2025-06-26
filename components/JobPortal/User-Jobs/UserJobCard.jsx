"use client";

import { useState } from "react";
import Link from "next/link";
import {
	MapPin,
	Briefcase,
	DollarSign,
	Clock,
	Bookmark,
	MoreHorizontal,
	Edit,
	Trash2,
	Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { toast } from "react-hot-toast";

export default function UserJobCard({ job, activeTab, onSave, onDelete }) {
	const [isLoading, setIsLoading] = useState(false);
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";

	const handleSave = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		setIsLoading(true);
		try {
			await onSave(job._id || job.id);
			toast.success("Job saved successfully!");
		} catch (error) {
			toast.error("Failed to save job");
		} finally {
			setIsLoading(false);
		}
	};

	const handleDelete = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (window.confirm("Are you sure you want to delete this job?")) {
			setIsLoading(true);
			try {
				await onDelete(job._id || job.id);
				toast.success("Job deleted successfully!");
			} catch (error) {
				toast.error("Failed to delete job");
			} finally {
				setIsLoading(false);
			}
		}
	};

	const daysAgo = Math.floor(
		(new Date() - new Date(job.createdAt)) / (1000 * 60 * 60 * 24)
	);
	const companyName =
		job.companyDetails?.company || job.company || "Unknown Company";
	const companyLogo = job.companyDetails?.logo || job.logo;

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6 transition-all duration-200">
			<div className="flex items-start justify-between">
				<div className="flex items-start gap-4 flex-1">
					<Avatar className="w-12 h-12">
						<AvatarImage src={companyLogo || "/placeholder.svg"} />
						<AvatarFallback className="bg-[var(--background-secondary)] text-lg">
							{companyName.charAt(0)}
						</AvatarFallback>
					</Avatar>

					<div className="flex-1 min-w-0">
						<div className="flex items-start justify-between">
							<div>
								<Link href={`/job-portal/job/${job._id || job.id}`}>
									<h3 className="text-lg font-semibold hover:text-orange-400 transition-colors cursor-pointer">
										{job.title}
									</h3>
								</Link>
								<p className="font-medium">{companyName}</p>
								{job.companyDetails?.noOfEmployees && (
									<p className="text-sm">
										{job.companyDetails.noOfEmployees} Employees
									</p>
								)}
							</div>

							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button size="sm" variant="ghost" className="cursor-pointer">
										<MoreHorizontal className="w-4 h-4" />
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align="end"
									className="bg-[var(--background-secondary)] border-white/20"
								>
									<DropdownMenuItem asChild>
										<Link
											href={`/job-portal/job/${job._id || job.id}`}
											className="flex items-center hover:bg-[var(--background-tertiary)] cursor-pointer"
										>
											<Eye className="w-4 h-4 mr-2" />
											View Details
										</Link>
									</DropdownMenuItem>
									{activeTab === "myJobs" && (
										<DropdownMenuItem className="flex items-center hover:bg-[var(--background-tertiary)] cursor-pointer">
											<Edit className="w-4 h-4 mr-2" />
											Edit Job
										</DropdownMenuItem>
									)}
									{activeTab === "savedJobs" ? (
										<DropdownMenuItem
											onClick={handleSave}
											disabled={isLoading}
											className="flex items-center hover:bg-[var(--background-tertiary)] cursor-pointer"
										>
											<Bookmark className="w-4 h-4 mr-2" />
											Remove from Saved
										</DropdownMenuItem>
									) : (
										<DropdownMenuItem
											onClick={handleDelete}
											disabled={isLoading}
											className="flex items-center text-red-400 hover:bg-[var(--background-tertiary)] cursor-pointer"
										>
											<Trash2 className="w-4 h-4 mr-2" />
											Delete Job
										</DropdownMenuItem>
									)}
								</DropdownMenuContent>
							</DropdownMenu>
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
								<span>{daysAgo} days ago</span>
							</div>
						</div>

						<p className="text-sm mt-3 line-clamp-2">
							{Array.isArray(job.jobDescription)
								? job.jobDescription[0]
								: job.description}
						</p>

						<div className="flex flex-wrap gap-2 mt-4">
							{job.skills?.slice(0, 6).map((skillObj, index) => {
								const skillName =
									typeof skillObj === "string" ? skillObj : skillObj.skill;
								const isPreferred =
									typeof skillObj === "object" ? skillObj.isPreferred : false;
								return (
									<Badge
										key={index}
										variant="secondary"
										className={`text-xs ${
											isPreferred
												? "bg-orange-600/20 text-orange-400 border border-orange-600/30"
												: "bg-[var(--background-secondary)]"
										}`}
									>
										{isPreferred && <span className="mr-1">★</span>}
										{skillName}
									</Badge>
								);
							})}
							{job.skills?.length > 6 && (
								<Badge
									variant="secondary"
									className="bg-[var(--background-secondary)] text-xs"
								>
									+{job.skills.length - 6} more
								</Badge>
							)}
						</div>

						{activeTab === "myJobs" && (
							<div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/20">
								<div className="text-sm">
									<span className="font-medium text-slate-300">
										{job.applicants?.length || 0}
									</span>{" "}
									applicants
								</div>
								<div className="text-sm">
									<span className="font-medium">
										{job.openings}
									</span>{" "}
									openings
								</div>
								<div className="text-sm">
									Status:{" "}
									<span
										className={`font-medium ${
											job.isActive ? "text-green-400" : "text-red-400"
										}`}
									>
										{job.isActive ? "Active" : "Inactive"}
									</span>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
