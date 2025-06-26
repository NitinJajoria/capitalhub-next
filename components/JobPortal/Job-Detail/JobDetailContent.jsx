"use client";

import {
	Calendar,
	MapPin,
	Briefcase,
	Users,
	Clock,
	GraduationCap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import JobDetailHeader from "@/components/JobPortal/Job-Detail/JobDetailHeader.jsx";

export default function JobDetailContent({ job, isLoading }) {
	if (isLoading) {
		return (
			<div className="space-y-6">
				{Array.from({ length: 6 }).map((_, index) => (
					<div
						key={index}
						className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm rounded-lg p-6 border animate-pulse"
					>
						<div className="h-6 bg-[var(--background-secondary)] rounded w-32 mb-4" />
						<div className="space-y-2">
							<div className="h-4 bg-[var(--background-secondary)] rounded w-full" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-3/4" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-1/2" />
						</div>
					</div>
				))}
			</div>
		);
	}

	if (!job) return null;

	return (
		<div className="space-y-6">
			{/* Job Header */}
			<JobDetailHeader job={job} isLoading={isLoading} />

			{/* Job Meta Information */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4">Job Information</h3>
				<div className="grid grid-cols-2 gap-4">
					<div className="flex items-center gap-2">
						<Briefcase className="w-5 h-5" />
						<span>{job.experience} Experience</span>
					</div>
					<div className="flex items-center gap-2">
						<Users className="w-5 h-5" />
						<span>{job.openings || "Multiple"} Openings</span>
					</div>
					<div className="flex items-center gap-2">
						<MapPin className="w-5 h-5" />
						<span>{job.location}</span>
					</div>
					<div className="flex items-center gap-2">
						<Clock className="w-5 h-5" />
						<span>{job.postedDays} days ago</span>
					</div>
				</div>
			</div>

			{/* Interview Details */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4">Interview Details</h3>
				<div className="space-y-3">
					<div className="flex items-center gap-2">
						<Calendar className="w-5 h-5" />
						<span>Interview scheduled for next week</span>
					</div>
					<div className="flex items-center gap-2">
						<MapPin className="w-5 h-5" />
						<span>Virtual/Remote Interview</span>
					</div>
				</div>
			</div>

			{/* Job Description */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4">Job Description</h3>
				<div className="space-y-3">
					<p>{job.description}</p>
					<ul className="list-disc list-inside space-y-2">
						<li>
							Develop, maintain, and optimize web applications using modern
							technologies
						</li>
						<li>
							Collaborate with cross-functional teams to deliver high-quality
							software solutions
						</li>
						<li>Participate in code reviews and maintain coding standards</li>
						<li>Stay updated with latest industry trends and best practices</li>
					</ul>
				</div>
			</div>

			{/* Role Details */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4">Role Details</h3>
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label className="text-sm">Role:</label>
						<p className="text-slate-300">{job.title}</p>
					</div>
					<div>
						<label className="text-sm">Industry Type:</label>
						<p className="text-slate-300">Technology</p>
					</div>
					<div>
						<label className="text-sm">Department:</label>
						<p className="text-slate-300">Engineering</p>
					</div>
					<div>
						<label className="text-sm">Employment Type:</label>
						<p className="text-slate-300">{job.employmentType}</p>
					</div>
					<div>
						<label className="text-sm">Work Mode:</label>
						<p>{job.workMode}</p>
					</div>
				</div>
			</div>

			{/* Education */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
					<GraduationCap className="w-5 h-5" />
					Education
				</h3>
				<p>
					Bachelor's degree in Computer Science, Engineering, or related field
				</p>
			</div>

			{/* Key Skills */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4">Key Skills</h3>
				<div className="flex flex-wrap gap-2">
					{job.skills?.map((skill, index) => (
						<Badge
							key={index}
							variant="secondary"
							className="bg-[var(--background-secondary)]"
						>
							{skill}
						</Badge>
					))}
				</div>
			</div>

			{/* Company Description */}
			<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
				<h3 className="text-lg font-semibold mb-4">About {job.company}</h3>
				<p>
					{job.company} is a leading technology company focused on innovation
					and excellence. We provide cutting-edge solutions and maintain a
					culture of continuous learning and growth.
				</p>
			</div>
		</div>
	);
}
