"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import JobDetailContent from "@/components/JobPortal/Job-Detail/JobDetailContent.jsx";
import JobDetailSidebar from "@/components/JobPortal/Job-Detail/JobDetailSidebar.jsx";
import { useJobDetail } from "@/components/JobPortal/Job-Detail/useJobDetail.jsx";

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

export default function JobDetailPage() {
	const { jobId } = useParams();
	const { job, isLoading, handleApply, handleSave, isApplying, isSaving } =
		useJobDetail(jobId);

	return (
		<div className="h-fit mt-[64px]">
			<div className="p-8">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-6"
				>
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
						<motion.div variants={itemVariants} className="lg:col-span-2">
							<JobDetailContent job={job} isLoading={isLoading} />
						</motion.div>

						<motion.div variants={itemVariants}>
							<JobDetailSidebar
								job={job}
								isLoading={isLoading}
								onApply={handleApply}
								onSave={handleSave}
								isApplying={isApplying}
								isSaving={isSaving}
							/>
						</motion.div>
					</div>
				</motion.div>
			</div>
		</div>
	);
}
