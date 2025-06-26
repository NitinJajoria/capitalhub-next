"use client";

import { useState } from "react";
import BasicInformationSection from "@/components/JobPortal/Add-job/Sections/BasicInformationSection.jsx";
import RoleDetailsSection from "@/components/JobPortal/Add-job/Sections/RoleDetailsSection.jsx";
import JobDescriptionSection from "@/components/JobPortal/Add-job/Sections/JobDescriptionSection.jsx";
import SkillsSection from "@/components/JobPortal/Add-job/Sections/SkillsSection.jsx";
import InterviewDetailsSection from "@/components/JobPortal/Add-job/Sections/InterviewDetailsSection.jsx";
import FormActions from "@/components/JobPortal/Add-job/Sections/FormActions.jsx";
import AddJobLoading from "@/components/JobPortal/Add-job/AddJobLoading.jsx";

export default function AddJobForm({
	formData,
	errors,
	companies,
	isLoading,
	onSubmit,
	onUpdateFormData,
	onReset,
}) {
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);
		try {
			await onSubmit(formData);
		} finally {
			setIsSubmitting(false);
		}
	};

	if (isLoading) {
		return <AddJobLoading />;
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-6">
			<BasicInformationSection
				formData={formData}
				errors={errors}
				companies={companies}
				onUpdateFormData={onUpdateFormData}
			/>

			<RoleDetailsSection
				formData={formData}
				errors={errors}
				onUpdateFormData={onUpdateFormData}
			/>

			<JobDescriptionSection
				formData={formData}
				errors={errors}
				onUpdateFormData={onUpdateFormData}
			/>

			<SkillsSection
				formData={formData}
				errors={errors}
				onUpdateFormData={onUpdateFormData}
			/>

			<InterviewDetailsSection
				formData={formData}
				errors={errors}
				onUpdateFormData={onUpdateFormData}
			/>

			<FormActions isSubmitting={isSubmitting} onReset={onReset} />
		</form>
	);
}
