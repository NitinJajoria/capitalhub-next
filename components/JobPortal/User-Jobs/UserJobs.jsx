"use client";

import { motion } from "framer-motion";
import UserJobsHeader from "@/components/JobPortal/User-Jobs/UserJobsHeader.jsx";
import UserJobsTabs from "@/components/JobPortal/User-Jobs/UserJobsTabs.jsx";
import UserJobsList from "@/components/JobPortal/User-Jobs/UserJobsList.jsx";
import { useUserJobs } from "@/components/JobPortal/User-Jobs/useUserJobs.jsx";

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

export default function UserJobsPage() {
	const {
		activeTab,
		jobs,
		isLoading,
		setActiveTab,
		handleSaveJob,
		handleDeleteJob,
	} = useUserJobs();

	return (
		<div className="min-h-screen">
			<div className="p-8">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-6"
				>
					<motion.div variants={itemVariants}>
						<UserJobsHeader />
					</motion.div>

					<motion.div variants={itemVariants}>
						<UserJobsTabs activeTab={activeTab} onTabChange={setActiveTab} />
					</motion.div>

					<motion.div variants={itemVariants}>
						<UserJobsList
							jobs={jobs}
							isLoading={isLoading}
							activeTab={activeTab}
							onSaveJob={handleSaveJob}
							onDeleteJob={handleDeleteJob}
						/>
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
}
