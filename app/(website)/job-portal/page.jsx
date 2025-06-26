"use client";

import { motion } from "framer-motion";
import JobPortalHeader from "@/components/JobPortal/Job-Portal/JobPortalHeader.jsx";
import JobSearchFilters from "@/components/JobPortal/Job-Portal/JobSearchFilters.jsx";
import JobsList from "@/components/JobPortal/Job-Portal/JobsList.jsx";
import JobPortalPagination from "@/components/JobPortal/Job-Portal/JobPortalPagination.jsx";
import { useJobPortal } from "@/components/JobPortal/Job-Portal/useJobPortal.jsx";

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 },
};

export default function JobPortalPage() {
	const {
		jobs,
		filteredJobs,
		currentPage,
		totalPages,
		filters,
		isLoading,
		isSidebarOpen,
		setCurrentPage,
		handleSearch,
		handleApplyFilters,
		handleSaveJob,
		toggleSidebar,
	} = useJobPortal();

	return (
		<div className="h-fit mt-[64px]">
			<div className="p-8">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-6"
				>
					<motion.div variants={itemVariants}>
						<JobPortalHeader
							onSearch={handleSearch}
							onToggleSidebar={toggleSidebar}
						/>
					</motion.div>

					<div className="flex items-center justify-between">
						<h2 className="text-xl font-semibold">{jobs.length} Jobs Found</h2>
					</div>

					<div className="flex gap-6">
						<motion.div
							variants={itemVariants}
							className={`transition-all duration-300 ${
								isSidebarOpen ? "w-80" : "w-0"
							}`}
						>
							<JobSearchFilters
								isOpen={isSidebarOpen}
								filters={filters}
								onApplyFilters={handleApplyFilters}
								jobCounts={{
									total: jobs.length,
									filtered: filteredJobs.length,
								}}
							/>
						</motion.div>

						<motion.div variants={itemVariants} className="flex-1">
							<JobsList
								jobs={filteredJobs}
								isLoading={isLoading}
								onSaveJob={handleSaveJob}
							/>

							{totalPages > 1 && (
								<div className="mt-6">
									<JobPortalPagination
										currentPage={currentPage}
										totalPages={totalPages}
										onPageChange={setCurrentPage}
									/>
								</div>
							)}
						</motion.div>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
