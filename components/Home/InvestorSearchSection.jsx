"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const investors = [
	{
		id: 1,
		logo: "360",
		name: "360 One Asset Management",
		location: "Bengaluru, 28 Years",
		ticketSize: "$1M - $50M",
		stages: ["Pre-Seed", "Seed", "Series A", "Series B"],
		sectors: ["Sector Agnostic"],
		type: "VC",
	},
	{
		id: 2,
		logo: "AUM",
		name: "AUM Ventures",
		location: "Bengaluru, 28 Years",
		ticketSize: "$1M - $50M",
		stages: ["Pre-Seed", "Seed", "Series A", "Series B"],
		sectors: ["Sector Agnostic"],
		type: "VC",
	},
	// {
	// 	id: 3,
	// 	logo: "ALL",
	// 	name: "All In Capital",
	// 	location: "Bengaluru, 28 Years",
	// 	ticketSize: "$1M - $50M",
	// 	stages: ["Pre-Seed", "Seed", "Series A", "Series B"],
	// 	sectors: ["Sector Agnostic"],
	// 	type: "VC",
	// },
	// {
	// 	id: 4,
	// 	logo: "SEQ",
	// 	name: "Sequoia India",
	// 	location: "Mumbai, 15 Years",
	// 	ticketSize: "$5M - $100M",
	// 	stages: ["Series A", "Series B"],
	// 	sectors: ["Fintech", "SaaS"],
	// 	type: "VC",
	// },
	// {
	// 	id: 5,
	// 	logo: "ACL",
	// 	name: "Accel Partners",
	// 	location: "Bengaluru, 12 Years",
	// 	ticketSize: "$2M - $60M",
	// 	stages: ["Seed", "Series A"],
	// 	sectors: ["AI/ML", "Healthtech"],
	// 	type: "VC",
	// },
	{
		id: 6,
		logo: "JDM",
		name: "John Doe Investments",
		location: "Delhi, 10 Years",
		ticketSize: "$500K - $5M",
		stages: ["Pre-Seed", "Seed"],
		sectors: ["Fintech", "SaaS"],
		type: "Investor",
	},
	{
		id: 7,
		logo: "SKC",
		name: "Sarah Knight Capital",
		location: "Mumbai, 8 Years",
		ticketSize: "$300K - $3M",
		stages: ["Pre-Seed", "Seed"],
		sectors: ["AI/ML", "Healthtech"],
		type: "Investor",
	},
	// {
	// 	id: 8,
	// 	logo: "UMW",
	// 	name: "Urban Millionaire Wealth",
	// 	location: "Hyderabad, 5 Years",
	// 	ticketSize: "$500K - $2M",
	// 	stages: ["Pre-Seed"],
	// 	sectors: ["SaaS"],
	// 	type: "Investor",
	// },
	// {
	// 	id: 9,
	// 	logo: "TGR",
	// 	name: "Tigerway Angels",
	// 	location: "Bengaluru, 12 Years",
	// 	ticketSize: "$100K - $1M",
	// 	stages: ["Pre-Seed", "Seed"],
	// 	sectors: ["Sector Agnostic"],
	// 	type: "Investor",
	// },
];

export function InvestorSearchSection() {
	// State for search and filters
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedStages, setSelectedStages] = useState([]);
	const [selectedSectors, setSelectedSectors] = useState([]);
	const [selectedLocations, setSelectedLocations] = useState([]);
	const [filteredInvestors, setFilteredInvestors] = useState(investors);
	const [activeTab, setActiveTab] = useState("VC"); // "VC" or "Investor"

	// Possible filter options
	const stageOptions = ["Pre-Seed", "Seed", "Series A", "Series B"];
	const sectorOptions = [
		"Sector Agnostic",
		"Fintech",
		"Healthtech",
		"SaaS",
		"AI/ML",
	];
	const locationOptions = ["Bengaluru", "Mumbai", "Delhi", "Hyderabad"];

	// Handle search input change
	const handleSearchChange = (e) => {
		setSearchQuery(e.target.value);
		applyFilters(
			e.target.value,
			selectedStages,
			selectedSectors,
			selectedLocations,
			activeTab
		);
	};

	// Toggle filter selection
	const toggleStage = (stage) => {
		const updated = selectedStages.includes(stage)
			? selectedStages.filter((s) => s !== stage)
			: [...selectedStages, stage];
		setSelectedStages(updated);
		applyFilters(
			searchQuery,
			updated,
			selectedSectors,
			selectedLocations,
			activeTab
		);
	};

	const toggleSector = (sector) => {
		const updated = selectedSectors.includes(sector)
			? selectedSectors.filter((s) => s !== sector)
			: [...selectedSectors, sector];
		setSelectedSectors(updated);
		applyFilters(
			searchQuery,
			selectedStages,
			updated,
			selectedLocations,
			activeTab
		);
	};

	const toggleLocation = (location) => {
		const updated = selectedLocations.includes(location)
			? selectedLocations.filter((l) => l !== location)
			: [...selectedLocations, location];
		setSelectedLocations(updated);
		applyFilters(
			searchQuery,
			selectedStages,
			selectedSectors,
			updated,
			activeTab
		);
	};

	// Toggle between VC and Investor
	const toggleType = (type) => {
		setActiveTab(type);
		applyFilters(
			searchQuery,
			selectedStages,
			selectedSectors,
			selectedLocations,
			type
		);
	};

	// Apply all filters
	const applyFilters = (search, stages, sectors, locations, type) => {
		let results = [...investors];

		// Filter by type (VC or Investor)
		results = results.filter((investor) => investor.type === type);

		// Apply search filter
		if (search) {
			const searchLower = search.toLowerCase();
			results = results.filter(
				(investor) =>
					investor.name.toLowerCase().includes(searchLower) ||
					investor.location.toLowerCase().includes(searchLower) ||
					investor.sectors.some((s) => s.toLowerCase().includes(searchLower)) ||
					investor.stages.some((s) => s.toLowerCase().includes(searchLower))
			);
		}

		// Apply stage filter
		if (stages.length > 0) {
			results = results.filter((investor) =>
				investor.stages.some((stage) => stages.includes(stage))
			);
		}

		// Apply sector filter
		if (sectors.length > 0) {
			results = results.filter((investor) =>
				investor.sectors.some((sector) => sectors.includes(sector))
			);
		}

		// Apply location filter
		if (locations.length > 0) {
			results = results.filter((investor) =>
				locations.some((loc) => investor.location.includes(loc))
			);
		}

		// Limit to 4 results
		results = results.slice(0, 4);

		setFilteredInvestors(results);
	};

	// Handle find VCs button click
	const handleFindVCs = () => {
		applyFilters(
			searchQuery,
			selectedStages,
			selectedSectors,
			selectedLocations,
			activeTab
		);
	};

	return (
		<section className="py-20 relative overflow-hidden">
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<motion.div
					className="text-center mb-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-6">
						Search for Angel Investors and VC's Effortlessly
					</h2>
					<div className="max-w-2xl mx-auto relative">
						<Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
						<Input
							type="text"
							placeholder="Type Sector, Stage or location and start finding your investors now"
							className="pl-12 py-6 bg-black/60 border-gray-800 rounded-full text-white"
							value={searchQuery}
							onChange={handleSearchChange}
						/>
					</div>

					{/* Custom Toggle Button for VC/Investor */}
					<div className="flex justify-center mt-4">
						<div className="bg-gray-800/80 rounded-full p-1 inline-flex">
							<button
								className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
									activeTab === "VC"
										? "bg-gradient-to-r from-orange-600 to-orange-300 text-white"
										: "text-gray-300 hover:text-white"
								}`}
								onClick={() => toggleType("VC")}
							>
								VC
							</button>
							<button
								className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
									activeTab === "Investor"
										? "bg-gradient-to-r from-orange-600 to-orange-300 text-white"
										: "text-gray-300 hover:text-white"
								}`}
								onClick={() => toggleType("Investor")}
							>
								Investor
							</button>
						</div>
					</div>
				</motion.div>

				<motion.div
					className="max-w-5xl mx-auto bg-black/40 rounded-xl border border-gray-800 overflow-hidden"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
					viewport={{ once: true }}
				>
					<div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4">
						<Popover>
							<PopoverTrigger asChild>
								<Button
									variant="outline"
									className="w-full justify-between bg-gray-900/70 border-gray-700 rounded-xl"
									size="lg"
								>
									Stage Focus
									<ChevronDown className="h-4 w-4 ml-2" />
								</Button>
							</PopoverTrigger>
							<PopoverContent className="w-56 p-0 bg-gray-900 border-gray-700">
								<div className="p-2">
									{stageOptions.map((stage) => (
										<div
											key={stage}
											className="flex items-center px-2 py-2 hover:bg-gray-800 cursor-pointer rounded"
											onClick={() => toggleStage(stage)}
										>
											<div
												className={cn(
													"w-4 h-4 mr-2 border rounded flex items-center justify-center",
													selectedStages.includes(stage)
														? "bg-purple-600 border-purple-600"
														: "border-gray-600"
												)}
											>
												{selectedStages.includes(stage) && (
													<Check className="h-3 w-3 text-white" />
												)}
											</div>
											<span>{stage}</span>
										</div>
									))}
								</div>
							</PopoverContent>
						</Popover>

						<Popover>
							<PopoverTrigger asChild>
								<Button
									variant="outline"
									className="w-full justify-between bg-gray-900/70 border-gray-700 rounded-xl"
									size="lg"
								>
									Sector
									<ChevronDown className="h-4 w-4 ml-2" />
								</Button>
							</PopoverTrigger>
							<PopoverContent className="w-56 p-0 bg-gray-900 border-gray-700">
								<div className="p-2">
									{sectorOptions.map((sector) => (
										<div
											key={sector}
											className="flex items-center px-2 py-2 hover:bg-gray-800 cursor-pointer rounded"
											onClick={() => toggleSector(sector)}
										>
											<div
												className={cn(
													"w-4 h-4 mr-2 border rounded flex items-center justify-center",
													selectedSectors.includes(sector)
														? "bg-purple-600 border-purple-600"
														: "border-gray-600"
												)}
											>
												{selectedSectors.includes(sector) && (
													<Check className="h-3 w-3 text-white" />
												)}
											</div>
											<span>{sector}</span>
										</div>
									))}
								</div>
							</PopoverContent>
						</Popover>

						<Popover>
							<PopoverTrigger asChild>
								<Button
									variant="outline"
									className="w-full justify-between bg-gray-900/70 border-gray-700 rounded-xl"
									size="lg"
								>
									Location
									<ChevronDown className="h-4 w-4 ml-2" />
								</Button>
							</PopoverTrigger>
							<PopoverContent className="w-56 p-0 bg-gray-900 border-gray-700">
								<div className="p-2">
									{locationOptions.map((location) => (
										<div
											key={location}
											className="flex items-center px-2 py-2 hover:bg-gray-800 cursor-pointer rounded"
											onClick={() => toggleLocation(location)}
										>
											<div
												className={cn(
													"w-4 h-4 mr-2 border rounded flex items-center justify-center",
													selectedLocations.includes(location)
														? "bg-purple-600 border-purple-600"
														: "border-gray-600"
												)}
											>
												{selectedLocations.includes(location) && (
													<Check className="h-3 w-3 text-white" />
												)}
											</div>
											<span>{location}</span>
										</div>
									))}
								</div>
							</PopoverContent>
						</Popover>

						<Button
							className="w-full bg-gradient-to-r from-orange-600 to-orange-300 text-white rounded-full"
							size="lg"
							onClick={handleFindVCs}
						>
							Find {activeTab === "VC" ? "VCs" : "Investors"}
						</Button>
					</div>

					<div className="divide-y divide-gray-800">
						{filteredInvestors.length > 0 ? (
							filteredInvestors.map((investor, index) => (
								<motion.div
									key={investor.id}
									className="p-6 hover:bg-gray-900/30 transition-colors cursor-pointer"
									initial={{ opacity: 0, y: 20 }}
									whileInView={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3, delay: index * 0.1 }}
									viewport={{ once: true }}
								>
									<div className="flex items-start">
										<div className="w-16 h-16 bg-gray-800 flex items-center justify-center mr-4 font-bold text-white  rounded-xl">
											{investor.logo}
										</div>
										<div className="flex-1">
											<div className="flex flex-col md:flex-row justify-between md:items-start">
												<div>
													<h3 className="text-lg font-semibold text-white">
														{investor.name}
													</h3>
													<p className="text-sm text-gray-400">
														{investor.location}
													</p>
												</div>
												<div className="text-left md:text-right mt-2 md:mt-0">
													<div className="text-sm text-gray-400">
														Ticket Size
													</div>
													<div className="font-semibold text-white">
														{investor.ticketSize}
													</div>
												</div>
											</div>

											<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
												<div className="mt-4 col-span-2 border-r border-gray-800">
													<div className="text-sm text-gray-400 mb-2">
														Stage Focus
													</div>
													<div className="flex flex-wrap gap-2">
														{investor.stages.map((stage) => (
															<span
																key={stage}
																className="bg-purple-900/50 text-purple-300 text-xs px-3 py-1 rounded-full"
															>
																{stage}
															</span>
														))}
													</div>
												</div>

												<div className="mt-4 col-span-1">
													<div className="text-sm text-gray-400 mb-2">
														Sector Focus
													</div>
													<div className="flex flex-wrap gap-2">
														{investor.sectors.map((sector) => (
															<span
																key={sector}
																className="bg-purple-900/50 text-purple-300 text-xs px-3 py-1 rounded-full"
															>
																{sector}
															</span>
														))}
													</div>
												</div>
											</div>
										</div>
									</div>
								</motion.div>
							))
						) : (
							<div className="p-8 text-center text-gray-400">
								No {activeTab === "VC" ? "VCs" : "investors"} found matching
								your criteria. Try adjusting your filters.
							</div>
						)}
					</div>

					{filteredInvestors.length > 0 && (
						<div className="p-4 flex justify-center">
							{/* <Button
								variant="outline"
								className="border-gray-800 hover:bg-gray-800/50 text-gray-300 rounded-xl"
							>
								Explore More
							</Button> */}
							<motion.div
								initial={{ opacity: 0, x: 20 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.5 }}
								viewport={{ once: true }}
							>
								<motion.button
									className="bg-[#272727] hover:bg-gradient-to-b from-orange-600 to-orange-400 text-white px-6 py-3 rounded-xl font-medium shadow-inner"
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									Explore More
								</motion.button>
							</motion.div>
						</div>
					)}
				</motion.div>
			</div>
		</section>
	);
}
