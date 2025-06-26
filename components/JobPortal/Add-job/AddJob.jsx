"use client";

import { motion } from "framer-motion";
import AddJobHeader from "@/components/JobPortal/Add-job/AddJobHeader.jsx";
import AddJobForm from "@/components/JobPortal/Add-job/AddJobForm.jsx";
import { useAddJob } from "@/components/JobPortal/Add-job/useAddJob.jsx";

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

export default function AddJobPage() {
	const {
		formData,
		errors,
		companies,
		isLoading,
		handleSubmit,
		updateFormData,
		resetForm,
	} = useAddJob();

	return (
		<div className="min-h-screen">
			<div className="max-w-5xl mx-auto px-4 py-6">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-6"
				>
					<motion.div variants={itemVariants}>
						<AddJobHeader />
					</motion.div>

					<motion.div variants={itemVariants}>
						<AddJobForm
							formData={formData}
							errors={errors}
							companies={companies}
							isLoading={isLoading}
							onSubmit={handleSubmit}
							onUpdateFormData={updateFormData}
							onReset={resetForm}
						/>
					</motion.div>
				</motion.div>
			</div>
		</div>
	);
}
