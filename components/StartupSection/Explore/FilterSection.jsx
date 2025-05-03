"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import StartupFilters from "./FilterComponents/StartupFilters";
import InvestorFilters from "./FilterComponents/InvestorFilters";
import FounderFilters from "./FilterComponents/FounderFilters";
import VCFilters from "./FilterComponents/VCFilters";

// Filter options data by tab
const filterOptions = {
	startup: {
		sectors: [
			"Technology",
			"Healthcare",
			"Finance",
			"Education",
			"E-Commerce",
			"Logistics",
			"Food & Beverage",
			"Manufacturing",
		],
		cities: [
			"Bangalore",
			"Mumbai",
			"Delhi",
			"Hyderabad",
			"Pune",
			"Chennai",
			"Kolkata",
			"Ahmedabad",
		],
		sizes: ["1-10", "11-50", "51-200", "201-500", "500+"],
		fundingRaised: [
			"Pre-seed",
			"Seed",
			"Series A",
			"Series B",
			"Series C+",
			"Bootstrapped",
		],
		productStages: ["Idea", "MVP", "Early Traction", "Scaling", "Established"],
		stages: ["Pre-revenue", "Early Revenue", "Growth", "Expansion", "Mature"],
		ages: ["<1 year", "1-3 years", "3-5 years", "5-10 years", ">10 years"],
	},
	founder: {
		sectors: [
			"Technology",
			"Healthcare",
			"Finance",
			"Education",
			"E-Commerce",
			"Logistics",
			"Food & Beverage",
			"Manufacturing",
		],
		cities: [
			"Bangalore",
			"Mumbai",
			"Delhi",
			"Hyderabad",
			"Pune",
			"Chennai",
			"Kolkata",
			"Ahmedabad",
		],
		genders: ["Male", "Female", "Non-binary", "Prefer not to say"],
		yearsOfExperience: ["0-2 years", "3-5 years", "6-10 years", "10+ years"],
		diversityMetrics: [
			"First-time Founder",
			"Serial Entrepreneur",
			"Women-led",
			"LGBTQ+ Founder",
			"Minority-owned",
		],
	},
	investor: {
		sectors: [
			"Technology",
			"Healthcare",
			"Finance",
			"Education",
			"E-Commerce",
			"Logistics",
			"Food & Beverage",
			"Manufacturing",
		],
		cities: [
			"Bangalore",
			"Mumbai",
			"Delhi",
			"Hyderabad",
			"Pune",
			"Chennai",
			"Kolkata",
			"Ahmedabad",
		],
		genders: ["Male", "Female", "Non-binary", "Prefer not to say"],
		investmentSizes: ["<₹10L", "₹10L-50L", "₹50L-1Cr", "₹1Cr-5Cr", "₹5Cr+"],
		investmentStages: ["Pre-seed", "Seed", "Series A", "Series B", "Series C+"],
	},
	vc: {
		sectorFocus: [
			"Technology",
			"Healthcare",
			"Finance",
			"Education",
			"E-Commerce",
			"Deep Tech",
			"SaaS",
			"Consumer",
		],
		stageFocus: [
			"Pre-seed",
			"Seed",
			"Series A",
			"Series B",
			"Growth",
			"Late Stage",
		],
		ticketSizes: ["<₹50L", "₹50L-2Cr", "₹2Cr-10Cr", "₹10Cr-50Cr", "₹50Cr+"],
	},
};

export default function FilterSection({ activeTab, onFilter, type }) {
	// Initial filter state with all possible fields
	const [filters, setFilters] = useState({
		sector: "",
		sectorFocus: "",
		city: "",
		employeeSize: "",
		size: "",
		fundingRaised: "",
		productStage: "",
		stage: "",
		stageFocus: "",
		age: "",
		gender: "",
		yearsOfExperience: "",
		diversityMetrics: "",
		investmentSize: "",
		investmentStage: "",
		ticketSize: "",
		search: "",
	});

	// Reset filters when tab changes
	useEffect(() => {
		setFilters({
			sector: "",
			sectorFocus: "",
			city: "",
			employeeSize: "",
			size: "",
			fundingRaised: "",
			productStage: "",
			stage: "",
			stageFocus: "",
			age: "",
			gender: "",
			yearsOfExperience: "",
			diversityMetrics: "",
			investmentSize: "",
			investmentStage: "",
			ticketSize: "",
			search: "",
		});
	}, [activeTab]);

	// Handle filter changes from child components
	const handleFilterChange = (updatedFilters) => {
		setFilters(updatedFilters);
		onFilter(updatedFilters);
	};

	// Render filter fields based on active tab
	const renderFilterFields = () => {
		switch (activeTab) {
			case "startup":
				return (
					<StartupFilters
						filterOptions={filterOptions.startup}
						filters={filters}
						onFilterChange={handleFilterChange}
						type={type}
						activeTab={activeTab}
					/>
				);

			case "founder":
				return (
					<FounderFilters
						filterOptions={filterOptions.founder}
						filters={filters}
						onFilterChange={handleFilterChange}
						type={type}
						activeTab={activeTab}
					/>
				);

			case "investor":
				return (
					<InvestorFilters
						filterOptions={filterOptions.investor}
						filters={filters}
						onFilterChange={handleFilterChange}
						type={type}
						activeTab={activeTab}
					/>
				);

			case "vc":
				return (
					<VCFilters
						filterOptions={filterOptions.vc}
						filters={filters}
						onFilterChange={handleFilterChange}
						type={type}
						activeTab={activeTab}
					/>
				);

			default:
				return null;
		}
	};

	return (
		<div>
			<AnimatePresence mode="wait">{renderFilterFields()}</AnimatePresence>
		</div>
	);
}
