"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { motion, AnimatePresence } from "framer-motion";

const filterOptions = {
	role: [
		"Full Stack Developer",
		"Frontend Developer",
		"Backend Developer",
		"Data Scientist",
		"DevOps Engineer",
		"Mobile Developer",
		"UI/UX Designer",
		"Product Manager",
	],
	experience: [
		"0-1 Years",
		"1-3 Years",
		"3-5 Years",
		"5-10 Years",
		"10+ Years",
	],
	location: [
		"Bangalore",
		"Mumbai",
		"Delhi",
		"Hyderabad",
		"Chennai",
		"Pune",
		"Kolkata",
	],
	salary: [
		"0-5 LPA",
		"5-10 LPA",
		"10-15 LPA",
		"15-25 LPA",
		"25-40 LPA",
		"40+ LPA",
	],
	workMode: ["Remote", "Hybrid", "On-site"],
	employmentType: ["Full-time", "Part-time", "Contract", "Internship"],
};

export default function JobSearchFilters({
	isOpen,
	filters,
	onApplyFilters,
	jobCounts,
}) {
	const [selectedFilters, setSelectedFilters] = useState(filters);
	const [expandedSections, setExpandedSections] = useState({});
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	const toggleSection = (section) => {
		setExpandedSections((prev) => ({
			...prev,
			[section]: !prev[section],
		}));
	};

	const handleFilterChange = (filterType, value, checked) => {
		setSelectedFilters((prev) => {
			const currentFilters = prev[filterType] || [];
			return {
				...prev,
				[filterType]: checked
					? [...currentFilters, value]
					: currentFilters.filter((f) => f !== value),
			};
		});
	};

	const resetFilters = () => {
		setSelectedFilters({});
		onApplyFilters({});
	};

	const applyFilters = () => {
		onApplyFilters(selectedFilters);
	};

	if (!isOpen) return null;

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg h-fit">
			<div className="p-4 border-b border-white/20">
				<div className="flex items-center justify-between">
					<h3 className="text-lg font-semibold">All Filters</h3>
					{Object.keys(selectedFilters).length > 0 && (
						<Button
							size="sm"
							variant="ghost"
							onClick={resetFilters}
							className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
						>
							<X className="w-4 h-4 mr-1" />
							Reset
						</Button>
					)}
				</div>
				<p className="text-sm mt-1">
					{jobCounts.filtered} of {jobCounts.total} jobs
				</p>
			</div>

			<div className="p-4 space-y-4 max-h-96 overflow-y-auto">
				{Object.entries(filterOptions).map(([filterType, options]) => {
					const isExpanded = expandedSections[filterType];
					const selectedCount = (selectedFilters[filterType] || []).length;

					return (
						<div
							key={filterType}
							className="border-b border-white/20 pb-4 last:border-b-0"
						>
							<button
								onClick={() => toggleSection(filterType)}
								className="flex items-center justify-between w-full text-left"
							>
								<span className="font-medium capitalize">
									{filterType === "employmentType"
										? "Employment Type"
										: filterType}
									{selectedCount > 0 && (
										<span
											className={`ml-2 px-2 py-1 text-xs rounded-full ${highlightBgClass}`}
										>
											{selectedCount}
										</span>
									)}
								</span>
								{isExpanded ? (
									<ChevronUp className="w-4 h-4" />
								) : (
									<ChevronDown className="w-4 h-4" />
								)}
							</button>

							<AnimatePresence>
								{isExpanded && (
									<motion.div
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: "auto", opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										className="mt-3 space-y-2"
									>
										{options.map((option) => {
											const isChecked = (
												selectedFilters[filterType] || []
											).includes(option);
											return (
												<div
													key={option}
													className="flex items-center space-x-2"
												>
													<Checkbox
														id={`${filterType}-${option}`}
														checked={isChecked}
														onCheckedChange={(checked) =>
															handleFilterChange(filterType, option, checked)
														}
													/>
													<label
														htmlFor={`${filterType}-${option}`}
														className="text-sm text-slate-300 cursor-pointer"
													>
														{option}
													</label>
												</div>
											);
										})}
									</motion.div>
								)}
							</AnimatePresence>
						</div>
					);
				})}
			</div>

			<div className="p-4 border-t border-white/20">
				<Button
					onClick={applyFilters}
					className={`w-full cursor-pointer ${highlightBgClass} ${highlightHoverClass}`}
				>
					Apply Filters
				</Button>
			</div>
		</div>
	);
}
