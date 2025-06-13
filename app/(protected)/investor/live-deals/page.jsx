"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Search, Filter, TrendingUp, Building2 } from "lucide-react";
import SkeletonCard from "@/components/InvestorSection/Live-Deals/LiveDealsPage/SkeletonCard.jsx";
import DealCard from "@/components/InvestorSection/Live-Deals/LiveDealsPage/DealCard.jsx";

// Mock data - replace with your API calls
import { mockDeals } from "@/constants/LiveDealsDetails.js";

export default function LiveDealsPage() {
	const [deals, setDeals] = useState([]);
	const [filteredDeals, setFilteredDeals] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [sortBy, setSortBy] = useState("featured");
	const [filterBy, setFilterBy] = useState("all");

	useEffect(() => {
		// Simulate API call
		const fetchDeals = async () => {
			setIsLoading(true);
			await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate loading
			setDeals(mockDeals);
			setFilteredDeals(mockDeals);
			setIsLoading(false);
		};

		fetchDeals();
	}, []);

	useEffect(() => {
		let filtered = deals.filter(
			(deal) =>
				deal.startupId.company
					.toLowerCase()
					.includes(searchTerm.toLowerCase()) ||
				deal.startupId.sector.toLowerCase().includes(searchTerm.toLowerCase())
		);

		if (filterBy !== "all") {
			filtered = filtered.filter(
				(deal) => deal.startupId.sector.toLowerCase() === filterBy
			);
		}

		// Sort deals
		filtered.sort((a, b) => {
			switch (sortBy) {
				case "featured":
					return b.featured - a.featured;
				case "funding-high":
					return Number.parseInt(b.fundingAsk) - Number.parseInt(a.fundingAsk);
				case "funding-low":
					return Number.parseInt(a.fundingAsk) - Number.parseInt(b.fundingAsk);
				case "newest":
					return new Date(b.createdAt) - new Date(a.createdAt);
				default:
					return 0;
			}
		});

		setFilteredDeals(filtered);
	}, [deals, searchTerm, sortBy, filterBy]);

	return (
		<div className="h-fit bg-[var(--background-primary)] m-8 rounded-lg">
			<div className="p-6">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className="mb-8"
				>
					<div className="flex items-center gap-3 mb-2">
						<Building2 className="w-8 h-8 text-lime-500" />
						<h1 className="text-3xl font-bold">Live Deals</h1>
					</div>
					<p className="">
						Discover and invest in promising startups seeking funding
					</p>
				</motion.div>

				{/* Filters */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.1 }}
					className="mb-8"
				>
					<Card className="p-4 bg-[var(--background-secondary)] border-none">
						<div className="flex flex-col md:flex-row gap-4">
							<div className="relative flex-1">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
								<Input
									placeholder="Search companies or sectors..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-10 bg-[var(--background-tertiary)] border-white/20 focus-visible:ring-lime-500 focus-visible:ring-1"
								/>
							</div>
							<Select value={filterBy} onValueChange={setFilterBy}>
								<SelectTrigger className="w-full md:w-48 bg-[var(--background-tertiary)] border-white/20">
									<Filter className="w-4 h-4 mr-2" />
									<SelectValue placeholder="Filter by sector" />
								</SelectTrigger>
								<SelectContent className="bg-[var(--background-tertiary)] border-white/20">
									<SelectItem
										value="all"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										All Sectors
									</SelectItem>
									<SelectItem
										value="b2b"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										B2B
									</SelectItem>
									<SelectItem
										value="education"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Education
									</SelectItem>
									<SelectItem
										value="fintech"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Fintech
									</SelectItem>
									<SelectItem
										value="healthcare"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Healthcare
									</SelectItem>
								</SelectContent>
							</Select>
							<Select value={sortBy} onValueChange={setSortBy}>
								<SelectTrigger className="w-full md:w-48 bg-[var(--background-tertiary)] border-white/20">
									<TrendingUp className="w-4 h-4 mr-2" />
									<SelectValue placeholder="Sort by" />
								</SelectTrigger>
								<SelectContent className="bg-[var(--background-tertiary)] border-white/20">
									<SelectItem
										value="featured"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Featured First
									</SelectItem>
									<SelectItem
										value="newest"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Newest First
									</SelectItem>
									<SelectItem
										value="funding-high"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Funding: High to Low
									</SelectItem>
									<SelectItem
										value="funding-low"
										className="hover:bg-[var(--background-secondary)] cursor-pointer"
									>
										Funding: Low to High
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</Card>
				</motion.div>

				{/* Results */}
				<AnimatePresence mode="wait">
					{isLoading ? (
						<motion.div
							key="loading"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
						>
							{[1, 2, 3].map((i) => (
								<SkeletonCard key={i} />
							))}
						</motion.div>
					) : (
						<motion.div
							key="content"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
						>
							{filteredDeals.length > 0 ? (
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
									{filteredDeals.map((deal, index) => (
										<DealCard key={deal._id} deal={deal} index={index} />
									))}
								</div>
							) : (
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									className="text-center py-12"
								>
									<Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
									<h3 className="text-xl font-semibold mb-2">No deals found</h3>
									<p className="">
										Try adjusting your search or filter criteria
									</p>
								</motion.div>
							)}
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
