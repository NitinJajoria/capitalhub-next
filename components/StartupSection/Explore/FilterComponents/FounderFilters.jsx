"use client";

import { motion } from "framer-motion";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const FounderFilters = ({
	filterOptions,
	filters,
	onFilterChange,
	type,
	activeTab,
}) => {
	// Handle filter change for individual fields
	const handleFilterChange = (key, value) => {
		const updatedFilters = { ...filters, [key]: value };
		onFilterChange(updatedFilters);
	};

	const handleSubmit = (e) => {
		if (e) e.preventDefault();
		onFilterChange(filters);
	};

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
		exit: {
			opacity: 0,
			transition: { duration: 0.2 },
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 300, damping: 24 },
		},
		exit: {
			y: -20,
			opacity: 0,
			transition: { duration: 0.2 },
		},
	};

	return (
		<motion.div
			className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
			exit="exit"
		>
			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Sector</label>
				<Select
					value={filters.sector}
					onValueChange={(value) => handleFilterChange("sector", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Sector" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.sectors.map((sector) => (
							<SelectItem
								key={sector.toLowerCase()}
								value={sector.toLowerCase()}
							>
								{sector}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">City</label>
				<Select
					value={filters.city}
					onValueChange={(value) => handleFilterChange("city", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="City" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.cities.map((city) => (
							<SelectItem key={city.toLowerCase()} value={city.toLowerCase()}>
								{city}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Gender</label>
				<Select
					value={filters.gender}
					onValueChange={(value) => handleFilterChange("gender", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Gender" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.genders.map((gender) => (
							<SelectItem
								key={gender.toLowerCase().replace(/\s+/g, "-")}
								value={gender.toLowerCase().replace(/\s+/g, "-")}
							>
								{gender}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Years of Experience</label>
				<Select
					value={filters.yearsOfExperience}
					onValueChange={(value) =>
						handleFilterChange("yearsOfExperience", value)
					}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Years of Experience" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.yearsOfExperience.map((exp) => (
							<SelectItem
								key={exp.toLowerCase().replace(/\s+/g, "-")}
								value={exp.toLowerCase().replace(/\s+/g, "-")}
							>
								{exp}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Diversity Metrics</label>
				<Select
					value={filters.diversityMetrics}
					onValueChange={(value) =>
						handleFilterChange("diversityMetrics", value)
					}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Diversity Metrics" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.diversityMetrics.map((metric) => (
							<SelectItem
								key={metric.toLowerCase().replace(/\s+/g, "-")}
								value={metric.toLowerCase().replace(/\s+/g, "-")}
							>
								{metric}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div
				className="col-span-1 md:col-span-2 lg:col-span-3"
				variants={itemVariants}
			>
				<label className="text-sm text-gray-400">Search</label>
				<div className="flex gap-4">
					<div className="relative flex-1">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
						<Input
							type="text"
							placeholder="Search keywords..."
							className={`pl-10 w-full border-white/20 bg-[var(--background-secondary)] ${
								type === "investor"
									? "focus:ring-lime-500 focus:border-lime-500"
									: "focus:ring-orange-500 focus:border-orange-500"
							}`}
							value={filters.searchQuery}
							onChange={(e) => handleFilterChange("searchQuery", e.target.value)}
						/>
					</div>

					<motion.div
						className="col-span-1 md:col-span-2 lg:col-span-3 flex justify-end"
						variants={itemVariants}
					>
						<Button
							onClick={handleSubmit}
							className={`w-full md:w-auto cursor-pointer ${
								type === "investor"
									? "bg-lime-500 hover:bg-lime-600 text-black"
									: "bg-orange-500 hover:bg-orange-600"
							}`}
						>
							Filter Founder
						</Button>
					</motion.div>
				</div>
			</motion.div>
		</motion.div>
	);
};

export default FounderFilters;
