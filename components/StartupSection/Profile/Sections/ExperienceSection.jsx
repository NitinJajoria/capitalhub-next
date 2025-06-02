"use client";

import { useState } from "react";
import { MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function ExperienceSection({
	experience,
	isPrivate,
	theme,
	id,
}) {
	const [expandedExperience, setExpandedExperience] = useState(null);
	const [showAllExperiences, setShowAllExperiences] = useState(false);

	// Ensure experience is an array
	const experienceArray = Array.isArray(experience)
		? experience
		: experience
		? [experience]
		: [];

	// For public profile, limit to most recent experience unless expanded
	const displayedExperiences =
		isPrivate || showAllExperiences
			? experienceArray
			: experienceArray.slice(0, 1);

	const toggleExperience = (index) => {
		setExpandedExperience(expandedExperience === index ? null : index);
	};

	if (experienceArray.length === 0) return null;

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">Experience</h2>

			<div className="space-y-4">
				{displayedExperiences.map((exp, index) => (
					<div
						key={index}
						className={`rounded-lg overflow-hidden ${
							expandedExperience === index
								? "bg-[var(--background-tertiary)]"
								: "bg-[var(--background-secondary)]"
						}`}
					>
						<div
							className="p-4 cursor-pointer flex items-start gap-4"
							onClick={() => toggleExperience(index)}
						>
							<div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
								{exp.logo ? (
									<img
										src={exp.logo || "/placeholder.svg"}
										alt={exp.companyName}
										className="h-full w-full object-contain"
									/>
								) : (
									<div className="h-full w-full bg-primary/20 flex items-center justify-center">
										<span className="font-medium text-primary">
											{exp.companyName?.charAt(0) || "C"}
										</span>
									</div>
								)}
							</div>

							<div className="flex-1 min-w-0">
								<h3 className="font-medium">
									{exp.role || "Full Stack Developer"}
								</h3>
								<p className="text-sm text-muted-foreground">
									{exp.companyName || "Capital Hub"}
								</p>
								<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mt-1">
									<span>
										{formatDate(exp.experienceDuration?.startYear)} -{" "}
										{formatDate(exp.experienceDuration?.endYear) || "Present"}
									</span>
									{exp.location && (
										<span className="flex items-center">
											<MapPin className="h-3 w-3 mr-1" />
											{exp.location}
										</span>
									)}
								</div>
							</div>

							{expandedExperience === index ? (
								<ChevronUp className="h-5 w-5 text-muted-foreground" />
							) : (
								<ChevronDown className="h-5 w-5 text-muted-foreground" />
							)}
						</div>

						{expandedExperience === index && exp.description && (
							<div className="px-4 pb-4 pt-0 border-t border-white/20">
								<p className="text-sm mt-3">{exp.description}</p>

								{/* Private profile shows additional details */}
								{isPrivate && exp.privateDetails && (
									<div className="mt-3 bg-muted/30 p-3 rounded-md">
										<h4 className="text-xs font-medium text-muted-foreground mb-1">
											Private Details
										</h4>
										<p className="text-sm">{exp.privateDetails}</p>
									</div>
								)}
							</div>
						)}
					</div>
				))}

				{/* Show more/less button */}
				{experienceArray.length > 1 && !isPrivate && (
					<button
						className="flex items-center justify-center w-full py-2 text-sm text-primary"
						onClick={() => setShowAllExperiences(!showAllExperiences)}
					>
						{showAllExperiences ? (
							<>
								<ChevronUp className="h-8 w-8 bg-orange-500 rounded-full cursor-pointer" />
							</>
						) : (
							<>
								<ChevronDown className="h-8 w-8 bg-orange-500 rounded-full cursor-pointer" />
							</>
						)}
					</button>
				)}
			</div>
		</section>
	);
}
