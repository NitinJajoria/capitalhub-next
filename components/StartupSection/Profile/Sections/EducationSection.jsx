"use client";

import { useState } from "react";
import { MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function EducationSection({ education, isPrivate, theme, id }) {
	const [expandedEducation, setExpandedEducation] = useState(null);
	const [showAllEducation, setShowAllEducation] = useState(false);

	// Ensure education is an array
	const educationArray = Array.isArray(education)
		? education
		: education
		? [education]
		: [];

	// For public profile, limit to most recent education unless expanded
	const displayedEducation =
		isPrivate || showAllEducation ? educationArray : educationArray.slice(0, 1);

	const toggleEducation = (index) => {
		setExpandedEducation(expandedEducation === index ? null : index);
	};

	if (educationArray.length === 0) return null;

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">Education</h2>

			<div className="space-y-4">
				{displayedEducation.map((edu, index) => (
					<div
						key={index}
						className={`rounded-lg overflow-hidden ${
							expandedEducation === index
								? "bg-[var(--background-tertiary)]"
								: "bg-[var(--background-secondary)]"
						}`}
					>
						<div
							className="p-4 cursor-pointer flex items-start gap-4"
							onClick={() => toggleEducation(index)}
						>
							<div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
								{edu.logo ? (
									<img
										src={edu.logo || "/placeholder.svg"}
										alt={edu.schoolName}
										className="h-full w-full object-cover"
									/>
								) : (
									<div className="h-full w-full bg-primary/20 flex items-center justify-center">
										<span className="font-medium text-primary">
											{edu.schoolName?.charAt(0) || "U"}
										</span>
									</div>
								)}
							</div>

							<div className="flex-1 min-w-0">
								<h3 className="font-medium">
									{edu.course || "B.Tech Mechanical Engineering"}
								</h3>
								<p className="text-sm text-muted-foreground">
									{edu.schoolName || "Delhi Technological University (DTU)"}
								</p>
								<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mt-1">
									<span>
										Graduated {formatDate(edu.passoutYear) || "June 2021"}
									</span>
									{edu.location && (
										<span className="flex items-center">
											<MapPin className="h-3 w-3 mr-1" />
											{edu.location}
										</span>
									)}
								</div>
							</div>

							{expandedEducation === index ? (
								<ChevronUp className="h-5 w-5 text-muted-foreground" />
							) : (
								<ChevronDown className="h-5 w-5 text-muted-foreground" />
							)}
						</div>

						{expandedEducation === index && edu.description && (
							<div className="px-4 pb-4 pt-0 border-t border-white/20">
								<p className="text-sm mt-3">{edu.description}</p>

								{/* Private profile shows additional details */}
								{isPrivate && edu.privateDetails && (
									<div className="mt-3 bg-muted/30 p-3 rounded-md">
										<h4 className="text-xs font-medium text-muted-foreground mb-1">
											Private Details
										</h4>
										<p className="text-sm">{edu.privateDetails}</p>
									</div>
								)}
							</div>
						)}
					</div>
				))}

				{/* Show more/less button */}
				{educationArray.length > 1 && !isPrivate && (
					<button
						className="flex items-center justify-center w-full py-2 text-sm text-primary"
						onClick={() => setShowAllEducation(!showAllEducation)}
					>
						{showAllEducation ? (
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
