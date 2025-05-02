"use client";

import { useState, useEffect } from "react";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

import TabButton from "@/components/StartupSection/Explore/TabButton";
import SearchBar from "@/components/StartupSection/Explore/SearchBar";
import FilterSection from "@/components/StartupSection/Explore/FilterSection";
import StartupCard from "@/components/StartupSection/Explore/StartupCard";
import InvestorCard from "@/components/StartupSection/Explore/InvestorCard";
import VCCard from "@/components/StartupSection/Explore/VCCard";
import FounderCard from "@/components/StartupSection/Explore/FounderCard";
import SelectionHeader from "@/components/StartupSection/Explore/SelectionHeader";
import AddToListDialog from "@/components/StartupSection/Explore/AddToListDialog";

// Mock data
import { startups, investors, vcs, founders } from "@/constants/Explore";

// Animation variants
const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.08,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { type: "spring", stiffness: 300, damping: 24 },
	},
};

const filterVariants = {
	hidden: { opacity: 0, height: 0, marginTop: 0 },
	visible: {
		opacity: 1,
		height: "auto",
		marginTop: 16,
		transition: { duration: 0.3 },
	},
};

export default function Explore({ type = "investor" }) {
	const [activeTab, setActiveTab] = useState("startup");
	const [showFilters, setShowFilters] = useState(false);
	const [showAiSearch, setShowAiSearch] = useState(false);
	const [selectedItems, setSelectedItems] = useState([]);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [filteredData, setFilteredData] = useState({
		startup: startups,
		investor: investors,
		vc: vcs,
		founder: founders,
	});

	useEffect(() => {
		document.title = "Explore | The Capital Hub";
	}, []);

	// Reset selected items when tab changes
	useEffect(() => {
		setSelectedItems([]);
	}, [activeTab]);

	const handleTabChange = (tab) => {
		setActiveTab(tab);
		setShowFilters(false);
	};

	const handleSearch = (query) => {
		console.log(`Searching for ${query} in ${activeTab} tab`);
		// Implement search logic here
	};

	const handleFilter = (filters) => {
		console.log(`Applying filters in ${activeTab} tab:`, filters);
		// Implement filter logic here
	};

	const handleSelectItem = (id) => {
		setSelectedItems((prev) => {
			if (prev.includes(id)) {
				return prev.filter((item) => item !== id);
			} else {
				return [...prev, id];
			}
		});
	};

	const handleSelectAll = (checked) => {
		if (checked) {
			// Select all items in the current tab
			const allIds = {
				investor: investors.map((item) => item.id),
				vc: vcs.map((item) => item.id),
			};
			setSelectedItems(allIds[activeTab] || []);
		} else {
			setSelectedItems([]);
		}
	};

	const handleAddToList = (listName) => {
		console.log(
			`Adding ${selectedItems.length} ${activeTab}s to ${listName} list`
		);
		// Implement add to list logic here
		setSelectedItems([]);
	};

	const getTitle = () => {
		return `Find ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} by`;
	};

	const isAllSelected = () => {
		if (activeTab === "investor") {
			return investors.length > 0 && selectedItems.length === investors.length;
		} else if (activeTab === "vc") {
			return vcs.length > 0 && selectedItems.length === vcs.length;
		}
		return false;
	};

	return (
		<div className="min-h-screen max-w-[90%] mx-auto">
			<motion.div
				className="container mx-auto py-8"
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<motion.div
					className="bg-[var(--background-primary)] rounded-lg p-6 mb-8"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.3 }}
				>
					<motion.h1
						className="text-xl font-bold mb-4"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.2 }}
					>
						{getTitle()}
					</motion.h1>

					<div className="flex justify-between items-center border-b border-white/20 pb-2 mb-4">
						<div className="flex">
							<TabButton
								active={activeTab === "startup"}
								onClick={() => handleTabChange("startup")}
								type={type}
							>
								Startup
							</TabButton>
							<TabButton
								active={activeTab === "founder"}
								onClick={() => handleTabChange("founder")}
								type={type}
							>
								Founder
							</TabButton>
							<TabButton
								active={activeTab === "investor"}
								onClick={() => handleTabChange("investor")}
								type={type}
							>
								Investor
							</TabButton>
							<TabButton
								active={activeTab === "vc"}
								onClick={() => handleTabChange("vc")}
								type={type}
							>
								VC
							</TabButton>
						</div>

						<div className="flex items-center gap-2">
							<motion.div
								whileHover={{ scale: 1.03 }}
								whileTap={{ scale: 0.97 }}
							>
								<Button
									onClick={() => setShowAiSearch(!showAiSearch)}
									variant="secondary"
									className={`flex items-center gap-2 cursor-pointer ${
										showAiSearch
											? type === "investor"
												? "bg-lime-500/20 text-lime-500"
												: "bg-orange-500/20 text-orange-500"
											: ""
									}`}
								>
									Search with AI
								</Button>
							</motion.div>

							<motion.div
								whileHover={{ scale: 1.03 }}
								whileTap={{ scale: 0.97 }}
							>
								<Button
									className={`cursor-pointer ${
										type === "investor"
											? "bg-lime-500 text-black hover:bg-lime-600"
											: "bg-orange-500 hover:bg-orange-600"
									}`}
								>
									Show All
								</Button>
							</motion.div>

							<motion.div
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
								animate={showFilters ? { rotate: 180 } : { rotate: 0 }}
								transition={{ duration: 0.3 }}
							>
								<Button
									variant="ghost"
									size="icon"
									onClick={() => setShowFilters(!showFilters)}
									className={`cursor-pointer ${
										showFilters
											? type === "investor"
												? "text-lime-500"
												: "text-orange-500"
											: ""
									}`}
								>
									<Filter className="h-5 w-5" />
								</Button>
							</motion.div>
						</div>
					</div>

					<SearchBar
						onSearch={handleSearch}
						showAiSearch={showAiSearch}
						type={type}
					/>

					<AnimatePresence>
						{showFilters && (
							<motion.div
								variants={filterVariants}
								initial="hidden"
								animate="visible"
								exit="hidden"
							>
								<FilterSection
									activeTab={activeTab}
									onFilter={handleFilter}
									type={type}
								/>
							</motion.div>
						)}
					</AnimatePresence>
				</motion.div>

				{/* Selection header for investor and VC tabs */}
				<AnimatePresence>
					{(activeTab === "investor" || activeTab === "vc") && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							transition={{ duration: 0.3 }}
						>
							<SelectionHeader
								type={type}
								selectedCount={selectedItems.length}
								onSelectAll={handleSelectAll}
								onAddToList={() => setDialogOpen(true)}
								allSelected={isAllSelected()}
							/>
						</motion.div>
					)}
				</AnimatePresence>

				{/* Content based on active tab */}
				<AnimatePresence mode="wait">
					<motion.div
						key={activeTab}
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.3 }}
					>
						{activeTab === "startup" && (
							<motion.div
								variants={containerVariants}
								initial="hidden"
								animate="visible"
							>
								{filteredData.startup.map((startup, index) => (
									<motion.div
										key={startup.id}
										variants={itemVariants}
										custom={index}
									>
										<StartupCard startup={startup} type={type} />
									</motion.div>
								))}
							</motion.div>
						)}

						{activeTab === "investor" && (
							<motion.div
								variants={containerVariants}
								initial="hidden"
								animate="visible"
							>
								{filteredData.investor.map((investor, index) => (
									<motion.div
										key={investor.id}
										variants={itemVariants}
										custom={index}
										whileHover={{ scale: 1.01 }}
										whileTap={{ scale: 0.99 }}
									>
										<InvestorCard
											investor={investor}
											selectable={true}
											selected={selectedItems.includes(investor.id)}
											onSelect={handleSelectItem}
											type={type}
										/>
									</motion.div>
								))}
							</motion.div>
						)}

						{activeTab === "vc" && (
							<motion.div
								variants={containerVariants}
								initial="hidden"
								animate="visible"
							>
								{filteredData.vc.map((vc, index) => (
									<motion.div
										key={vc.id}
										variants={itemVariants}
										custom={index}
										whileHover={{ scale: 1.01 }}
										whileTap={{ scale: 0.99 }}
									>
										<VCCard
											vc={vc}
											selectable={true}
											selected={selectedItems.includes(vc.id)}
											onSelect={handleSelectItem}
											type={type}
										/>
									</motion.div>
								))}
							</motion.div>
						)}

						{activeTab === "founder" && (
							<motion.div
								variants={containerVariants}
								initial="hidden"
								animate="visible"
							>
								{filteredData.founder.map((founder, index) => (
									<motion.div
										key={founder.id}
										variants={itemVariants}
										custom={index}
									>
										<FounderCard founder={founder} type={type} />
									</motion.div>
								))}
							</motion.div>
						)}
					</motion.div>
				</AnimatePresence>

				{/* Add to list dialog */}
				<AddToListDialog
					open={dialogOpen}
					onOpenChange={setDialogOpen}
					type={activeTab}
					count={selectedItems.length}
					onAddToList={handleAddToList}
				/>
			</motion.div>
		</div>
	);
}
