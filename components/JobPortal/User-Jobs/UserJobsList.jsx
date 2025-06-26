"use client";

import { motion, AnimatePresence } from "framer-motion";
import UserJobCard from "./UserJobCard";
import UserJobsLoading from "./UserJobsLoading";
import UserJobsEmpty from "./UserJobsEmpty";

export default function UserJobsList({
	jobs,
	isLoading,
	activeTab,
	onSaveJob,
	onDeleteJob,
}) {
	if (isLoading) {
		return <UserJobsLoading />;
	}

	if (jobs.length === 0) {
		return <UserJobsEmpty activeTab={activeTab} />;
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">
					{activeTab === "myJobs" ? "My Job Listings" : "Saved Jobs"} (
					{jobs.length})
				</h2>
			</div>

			<AnimatePresence>
				{jobs.map((job, index) => (
					<motion.div
						key={job._id || job.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
						transition={{ delay: index * 0.05 }}
					>
						<UserJobCard
							job={job}
							activeTab={activeTab}
							onSave={onSaveJob}
							onDelete={onDeleteJob}
						/>
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	);
}
