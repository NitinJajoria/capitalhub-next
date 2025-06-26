"use client";

import { motion, AnimatePresence } from "framer-motion";
import JobCard from "./JobCard";
import JobsLoading from "./JobsLoading";
import JobsEmpty from "./JobsEmpty";

export default function JobsList({ jobs, isLoading, onSaveJob }) {
	if (isLoading) {
		return <JobsLoading />;
	}

	if (jobs.length === 0) {
		return <JobsEmpty />;
	}

	return (
		<div className="space-y-4">
			<AnimatePresence>
				{jobs.map((job, index) => (
					<motion.div
						key={job.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
						transition={{ delay: index * 0.05 }}
					>
						<JobCard job={job} onSave={onSaveJob} />
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	);
}
