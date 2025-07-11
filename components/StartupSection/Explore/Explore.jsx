"use client";

import { useState, useEffect, useMemo } from "react";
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
import SkeletonCard from "@/components/StartupSection/Explore/SkeletonCard.jsx";
import ExploreResultsHeader from "@/components/StartupSection/Explore/ExploreResultsHeader";
import ExplorePagination from "@/components/StartupSection/Explore/ExplorePagination";

// RTK Query hooks
import {
	useGetExploreDataQuery,
	useGetExploreFiltersQuery,
} from "@/redux/api/exploreApi.js";

import { useCurrentSection } from "@/hooks/useCurrentSection.js";
import { useCampaignData } from "@/hooks/useCampaignData.js";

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

// Error component
const ErrorMessage = ({ message, onRetry }) => (
	<div className="flex flex-col items-center justify-center py-12 text-center">
		<p className="text-red-500 mb-4">{message}</p>
		<Button onClick={onRetry} variant="outline">
			Try Again
		</Button>
	</div>
);

export default function Explore() {
	const { currentSection } = useCurrentSection();
	const [activeTab, setActiveTab] = useState("startup");
	const [showFilters, setShowFilters] = useState(false);
	const [showAiSearch, setShowAiSearch] = useState(false);
	const [selectedItems, setSelectedItems] = useState([]);
	const [dialogOpen, setDialogOpen] = useState(false);

	// Add campaign data hook for lists
	const { lists, loading: listsLoading, fetchLists } = useCampaignData();

	useEffect(() => {
		fetchLists();
	}, []);

	// Search and filter states
	const [searchQuery, setSearchQuery] = useState("");
	const [aiMessage, setAiMessage] = useState("");
	const [filters, setFilters] = useState({});

	// Page state
	const [page, setPage] = useState(1);

	// Memoize query parameters to prevent unnecessary re-renders
	const queryParams = useMemo(
		() => ({
			type: activeTab,
			filters,
			searchQuery: showAiSearch ? aiMessage : searchQuery,
			aiMessage: showAiSearch ? aiMessage : "",
			page,
		}),
		[activeTab, filters, searchQuery, aiMessage, showAiSearch, page]
	);

	// RTK Query hooks for fetching data
	const {
		data: exploreData,
		error: exploreError,
		isLoading: isLoadingExplore,
		isFetching: isFetchingExplore,
		refetch: refetchExplore,
	} = useGetExploreDataQuery(queryParams, {
		// Skip the query if no active tab
		skip: !activeTab,
		// Refetch on mount/focus
		refetchOnMountOrArgChange: true,
	});

	const {
		data: filtersData,
		error: filtersError,
		isLoading: isLoadingFilters,
		refetch: refetchFilters,
	} = useGetExploreFiltersQuery(activeTab, {
		skip: !activeTab,
	});

	useEffect(() => {
		document.title = "Explore | The Capital Hub";
	}, []);

	// Reset selected items, filters, and page when tab changes
	useEffect(() => {
		setSelectedItems([]);
		setFilters({});
		setSearchQuery("");
		setAiMessage("");
		setPage(1);
	}, [activeTab]);

	// Reset page when filters or search change
	useEffect(() => {
		setPage(1);
	}, [filters, searchQuery, aiMessage]);

	const handlePageChange = (newPage) => {
		setPage(newPage);
		// Scroll to top when page changes
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const handleTabChange = (tab) => {
		setActiveTab(tab);
		setShowFilters(false);
	};

	const handleSearch = (query) => {
		if (showAiSearch) {
			setAiMessage(query);
		} else {
			setSearchQuery(query);
		}
	};

	const handleFilter = (newFilters) => {
		setFilters(newFilters);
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
		if (checked && exploreData?.data) {
			// Select all items in the current data
			const allIds = exploreData.data.map(
				(item) => item._id || item.investorId || item.founderId || item.id
			);
			setSelectedItems(allIds);
		} else {
			setSelectedItems([]);
		}
	};

	const handleAddToList = (listName) => {
		// Implement add to list logic here
		setSelectedItems([]);
	};

	const getTitle = () => {
		return `Find ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} by`;
	};

	const isAllSelected = () => {
		if (!exploreData?.data) return false;
		return (
			exploreData.data.length > 0 &&
			selectedItems.length === exploreData.data.length
		);
	};

	// Handle retry for both data and filters
	const handleRetry = () => {
		refetchExplore();
		refetchFilters();
	};

	// Get current data based on active tab
	const getCurrentData = () => {
		return exploreData?.data || [];
	};

	// Show error state
	if (exploreError && !isLoadingExplore) {
		return (
			<div className="min-h-screen max-w-[90%] mx-auto">
				<div className="container mx-auto py-8">
					<ErrorMessage
						message={exploreError?.data?.message || "Failed to load data"}
						onRetry={handleRetry}
					/>
				</div>
			</div>
		);
	}

	const currentData = getCurrentData();
	const isLoading = isLoadingExplore || isFetchingExplore;
	const currentPage = exploreData?.currentPage || 1;
	const totalPages = exploreData?.totalPages || 1;
	const totalResults = exploreData?.totalResults || 0;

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
								type={currentSection}
							>
								Startup
							</TabButton>
							<TabButton
								active={activeTab === "founder"}
								onClick={() => handleTabChange("founder")}
								type={currentSection}
							>
								Founder
							</TabButton>
							<TabButton
								active={activeTab === "investor"}
								onClick={() => handleTabChange("investor")}
								type={currentSection}
							>
								Investor
							</TabButton>
							<TabButton
								active={activeTab === "vc"}
								onClick={() => handleTabChange("vc")}
								type={currentSection}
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
											? currentSection === "investor"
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
										currentSection === "investor"
											? "bg-lime-500 text-black hover:bg-lime-600"
											: "bg-orange-500 hover:bg-orange-600"
									}`}
									onClick={() => {
										setFilters({});
										setSearchQuery("");
										setAiMessage("");
									}}
									disabled={isLoading}
								>
									{isLoading ? "Loading..." : "Show All"}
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
											? currentSection === "investor"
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
						type={currentSection}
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
									type={currentSection}
									filtersData={filtersData?.data}
									isLoadingFilters={isLoadingFilters}
									filtersError={filtersError}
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
								type={activeTab}
								selectedCount={selectedItems.length}
								onSelectAll={handleSelectAll}
								onAddToList={() => setDialogOpen(true)}
								allSelected={isAllSelected()}
							/>
						</motion.div>
					)}
				</AnimatePresence>

				{/* Results header */}
				{!isLoading && currentData.length > 0 && (
					<ExploreResultsHeader
						currentPage={currentPage}
						totalResults={totalResults}
						activeTab={activeTab}
						type={currentSection}
						isLoading={isLoading}
					/>
				)}

				{/* Content based on active tab */}
				<AnimatePresence mode="wait">
					<motion.div
						key={activeTab}
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.3 }}
					>
						{/* Show skeleton loading */}
						{isLoading && (
							<motion.div
								variants={containerVariants}
								initial="hidden"
								animate="visible"
							>
								{[1, 2, 3, 4, 5].map((i) => (
									<motion.div key={i} variants={itemVariants}>
										<SkeletonCard type={currentSection} />
									</motion.div>
								))}
							</motion.div>
						)}

						{/* Show content when loaded */}
						{!isLoading && currentData.length > 0 && (
							<>
								{activeTab === "startup" && (
									<motion.div
										variants={containerVariants}
										initial="hidden"
										animate="visible"
									>
										{currentData.map((startup, index) => (
											<motion.div
												key={startup._id || startup.id}
												variants={itemVariants}
												custom={index}
											>
												<StartupCard startup={startup} type={currentSection} />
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
										{currentData.map((investor, index) => (
											<motion.div
												key={investor.investorId || investor.id}
												variants={itemVariants}
												custom={index}
												whileHover={{ scale: 1.01 }}
												whileTap={{ scale: 0.99 }}
											>
												<InvestorCard
													investor={investor}
													selectable={true}
													selected={selectedItems.includes(
														investor.investorId || investor.id
													)}
													onSelect={handleSelectItem}
													type={currentSection}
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
										{currentData.map((vc, index) => (
											<motion.div
												key={vc._id || vc.id}
												variants={itemVariants}
												custom={index}
												whileHover={{ scale: 1.01 }}
												whileTap={{ scale: 0.99 }}
											>
												<VCCard
													vc={vc}
													selectable={true}
													selected={selectedItems.includes(vc._id || vc.id)}
													onSelect={handleSelectItem}
													type={currentSection}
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
										{currentData.map((founder, index) => (
											<motion.div
												key={founder.founderId || founder.id}
												variants={itemVariants}
												custom={index}
											>
												<FounderCard founder={founder} type={currentSection} />
											</motion.div>
										))}
									</motion.div>
								)}
							</>
						)}

						{/* Show empty state */}
						{!isLoading && currentData.length === 0 && (
							<div className="text-center py-12">
								<p className="text-gray-500 mb-4">
									No {activeTab}s found
									{(searchQuery ||
										aiMessage ||
										Object.keys(filters).length > 0) &&
										" matching your criteria"}
								</p>
								<Button
									onClick={() => {
										setFilters({});
										setSearchQuery("");
										setAiMessage("");
									}}
									variant="outline"
								>
									Clear Filters
								</Button>
							</div>
						)}
					</motion.div>
				</AnimatePresence>

				{/* Pagination */}
				{!isLoading && currentData.length > 0 && totalPages > 1 && (
					<ExplorePagination
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
						type={currentSection}
					/>
				)}

				{/* Add to list dialog */}
				<AddToListDialog
					open={dialogOpen}
					onOpenChange={setDialogOpen}
					type={activeTab}
					count={selectedItems.length}
					onAddToList={handleAddToList}
					lists={lists}
					loading={listsLoading}
					onRefresh={fetchLists}
				/>
			</motion.div>
		</div>
	);
}
