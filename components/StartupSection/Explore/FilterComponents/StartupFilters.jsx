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

const StartupFilters = ({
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
				<label className="text-sm text-gray-400">Size</label>
				<Select
					value={filters.size}
					onValueChange={(value) => handleFilterChange("size", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Size" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.sizes.map((size) => (
							<SelectItem key={size} value={size}>
								{size}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Funding Raised</label>
				<Select
					value={filters.fundingRaised}
					onValueChange={(value) => handleFilterChange("fundingRaised", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Funding Raised" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.fundingRaised.map((funding) => (
							<SelectItem
								key={funding.toLowerCase().replace(/\s+/g, "-")}
								value={funding.toLowerCase().replace(/\s+/g, "-")}
							>
								{funding}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Product Stage</label>
				<Select
					value={filters.productStage}
					onValueChange={(value) => handleFilterChange("productStage", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Product Stage" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.productStages.map((stage) => (
							<SelectItem
								key={stage.toLowerCase().replace(/\s+/g, "-")}
								value={stage.toLowerCase().replace(/\s+/g, "-")}
							>
								{stage}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Stage</label>
				<Select
					value={filters.stage}
					onValueChange={(value) => handleFilterChange("stage", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Stage" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.stages.map((stage) => (
							<SelectItem
								key={stage.toLowerCase().replace(/\s+/g, "-")}
								value={stage.toLowerCase().replace(/\s+/g, "-")}
							>
								{stage}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</motion.div>

			<motion.div className="space-y-2" variants={itemVariants}>
				<label className="text-sm text-gray-400">Age</label>
				<Select
					value={filters.age}
					onValueChange={(value) => handleFilterChange("age", value)}
				>
					<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
						<SelectValue placeholder="Age" />
					</SelectTrigger>
					<SelectContent className="w-full bg-[var(--background-secondary)]">
						{filterOptions.ages.map((age) => (
							<SelectItem
								key={age.replace(/\s+/g, "-")}
								value={age.replace(/\s+/g, "-")}
							>
								{age}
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
							Filter Startup
						</Button>
					</motion.div>
				</div>
			</motion.div>
		</motion.div>
	);
};

export default StartupFilters;
