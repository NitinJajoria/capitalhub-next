"use client";

import { useState, useCallback, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
	useGetUserByIdQuery,
	useAddEducationMutation,
	useUpdateEducationMutation,
	useDeleteEducationMutation,
	useAddExperienceMutation,
	useUpdateExperienceMutation,
	useDeleteExperienceMutation,
} from "@/redux/api/userApi.js";
import { useCurrentUserData } from "@/hooks/useCurrentUserData";

export function useEducationExperience() {
	const { userId } = useCurrentUserData();

	// RTK Query hooks
	const {
		data: userData,
		isLoading: isLoadingUser,
		error: userError,
	} = useGetUserByIdQuery(userId, {
		skip: !userId,
	});

	const [addEducation, { isLoading: isAddingEducation }] =
		useAddEducationMutation();
	const [updateEducation, { isLoading: isUpdatingEducation }] =
		useUpdateEducationMutation();
	const [deleteEducation, { isLoading: isDeletingEducation }] =
		useDeleteEducationMutation();

	const [addExperience, { isLoading: isAddingExperience }] =
		useAddExperienceMutation();
	const [updateExperience, { isLoading: isUpdatingExperience }] =
		useUpdateExperienceMutation();
	const [deleteExperience, { isLoading: isDeletingExperience }] =
		useDeleteExperienceMutation();

	// Local state for editing
	const [localExperiences, setLocalExperiences] = useState([]);
	const [localEducation, setLocalEducation] = useState([]);
	const [isEditingExp, setIsEditingExp] = useState(false);
	const [isEditingEdu, setIsEditingEdu] = useState(false);
	const [showNewExpForm, setShowNewExpForm] = useState(false);
	const [showNewEduForm, setShowNewEduForm] = useState(false);

	// Sync API data with local state
	useEffect(() => {
		if (userData?.data) {
			setLocalExperiences(userData.data.user.experience || []);
			setLocalEducation(userData.data.user.education || []);
		}
	}, [userData]);

	// Loading states
	const isLoading =
		isLoadingUser ||
		isAddingEducation ||
		isUpdatingEducation ||
		isDeletingEducation ||
		isAddingExperience ||
		isUpdatingExperience ||
		isDeletingExperience;

	// Experience handlers
	const updateExperienceLocal = useCallback((id, field, value) => {
		setLocalExperiences((prev) =>
			prev.map((exp) => {
				if (exp._id === id || exp.id === id) {
					if (field === "experienceDuration") {
						return {
							...exp,
							experienceDuration: { ...exp.experienceDuration, ...value },
						};
					}
					return { ...exp, [field]: value };
				}
				return exp;
			})
		);
	}, []);

	const removeExperienceLocal = useCallback((id) => {
		setLocalExperiences((prev) =>
			prev.filter((exp) => exp._id !== id && exp.id !== id)
		);
	}, []);

	const addNewExperience = useCallback(
		async (newExp) => {
			try {
				const experienceData = {
					companyName: newExp.companyName,
					role: newExp.role,
					location: newExp.location,
					experienceDuration: newExp.experienceDuration,
					description: newExp.description,
					logo: newExp.logo,
				};

				const result = await addExperience({
					userId,
					experienceData,
				}).unwrap();

				toast.success("Experience added successfully");
				setShowNewExpForm(false);

				return result;
			} catch (error) {
				console.error("Error adding experience:", error);
				toast.error(error?.data?.message || "Failed to add experience");
				throw error;
			}
		},
		[addExperience, userId]
	);

	const saveExperienceChanges = useCallback(
		async (experienceId, experienceData) => {
			try {
				const result = await updateExperience({
					experienceId,
					experienceData,
				}).unwrap();

				toast.success("Experience updated successfully");
				return result;
			} catch (error) {
				console.error("Error updating experience:", error);
				toast.error(error?.data?.message || "Failed to update experience");
				throw error;
			}
		},
		[updateExperience]
	);

	const deleteExperienceById = useCallback(
		async (experienceId) => {
			try {
				await deleteExperience(experienceId).unwrap();
				toast.success("Experience deleted successfully");
			} catch (error) {
				console.error("Error deleting experience:", error);
				toast.error(error?.data?.message || "Failed to delete experience");
				throw error;
			}
		},
		[deleteExperience]
	);

	// Education handlers
	const updateEducationLocal = useCallback((id, field, value) => {
		setLocalEducation((prev) =>
			prev.map((edu) =>
				edu._id === id || edu.id === id ? { ...edu, [field]: value } : edu
			)
		);
	}, []);

	const removeEducationLocal = useCallback((id) => {
		setLocalEducation((prev) =>
			prev.filter((edu) => edu._id !== id && edu.id !== id)
		);
	}, []);

	const addNewEducation = useCallback(
		async (newEdu) => {
			try {
				const educationData = {
					schoolName: newEdu.schoolName,
					course: newEdu.course,
					location: newEdu.location,
					passoutYear: newEdu.passoutYear,
					description: newEdu.description,
					logo: newEdu.logo,
				};

				const result = await addEducation({
					userId,
					educationData,
				}).unwrap();

				toast.success("Education added successfully");
				setShowNewEduForm(false);

				return result;
			} catch (error) {
				console.error("Error adding education:", error);
				toast.error(error?.data?.message || "Failed to add education");
				throw error;
			}
		},
		[addEducation, userId]
	);

	const saveEducationChanges = useCallback(
		async (educationId, educationData) => {
			try {
				const result = await updateEducation({
					educationId,
					educationData,
				}).unwrap();

				toast.success("Education updated successfully");
				return result;
			} catch (error) {
				console.error("Error updating education:", error);
				toast.error(error?.data?.message || "Failed to update education");
				throw error;
			}
		},
		[updateEducation]
	);

	const deleteEducationById = useCallback(
		async (educationId) => {
			try {
				await deleteEducation(educationId).unwrap();
				toast.success("Education deleted successfully");
			} catch (error) {
				console.error("Error deleting education:", error);
				toast.error(error?.data?.message || "Failed to delete education");
				throw error;
			}
		},
		[deleteEducation]
	);

	// Save existing changes (bulk update)
	const handleSaveExisting = useCallback(async () => {
		try {
			const promises = [];

			// Update all modified experiences
			if (isEditingExp) {
				localExperiences.forEach((exp) => {
					if (exp._id) {
						promises.push(saveExperienceChanges(exp._id, exp));
					}
				});
			}

			// Update all modified education
			if (isEditingEdu) {
				localEducation.forEach((edu) => {
					if (edu._id) {
						promises.push(saveEducationChanges(edu._id, edu));
					}
				});
			}

			await Promise.all(promises);

			setIsEditingExp(false);
			setIsEditingEdu(false);
			toast.success("All changes saved successfully");
		} catch (error) {
			console.error("Error saving changes:", error);
			toast.error("Failed to save some changes");
		}
	}, [
		isEditingExp,
		isEditingEdu,
		localExperiences,
		localEducation,
		saveExperienceChanges,
		saveEducationChanges,
	]);

	return {
		// Data
		experiences: localExperiences,
		education: localEducation,
		userData: userData?.data,

		// Loading states
		isLoading,
		isLoadingUser,

		// Edit states
		isEditingExp,
		isEditingEdu,
		showNewExpForm,
		showNewEduForm,

		// Setters
		setIsEditingExp,
		setIsEditingEdu,
		setShowNewExpForm,
		setShowNewEduForm,

		// Experience methods
		updateExperience: updateExperienceLocal,
		removeExperience: removeExperienceLocal,
		addNewExperience,
		saveExperienceChanges,
		deleteExperienceById,

		// Education methods
		updateEducation: updateEducationLocal,
		removeEducation: removeEducationLocal,
		addNewEducation,
		saveEducationChanges,
		deleteEducationById,

		// Common methods
		handleSaveExisting,

		// Error states
		error: userError,
	};
}

// Validation functions
export const validateExperience = (data) => {
	const errors = {};

	if (!data.companyName?.trim())
		errors.companyName = "Company name is required";
	if (!data.role?.trim()) errors.role = "Role is required";
	if (!data.location?.trim()) errors.location = "Location is required";
	if (!data.experienceDuration?.startYear)
		errors.startYear = "Start date is required";
	if (!data.experienceDuration?.endYear)
		errors.endYear = "End date is required";

	// Validate date range
	if (data.experienceDuration?.startYear && data.experienceDuration?.endYear) {
		const startDate = new Date(data.experienceDuration.startYear);
		const endDate = new Date(data.experienceDuration.endYear);

		if (startDate >= endDate) {
			errors.dateRange = "End date must be after start date";
		}
	}

	return errors;
};

export const validateEducation = (data) => {
	const errors = {};

	if (!data.schoolName?.trim()) errors.schoolName = "School name is required";
	if (!data.course?.trim()) errors.course = "Course is required";
	if (!data.location?.trim()) errors.location = "Location is required";
	if (!data.passoutYear) errors.passoutYear = "Graduation date is required";

	// Validate graduation date is not in the future
	if (data.passoutYear) {
		const gradDate = new Date(data.passoutYear);
		const today = new Date();

		if (gradDate > today) {
			errors.passoutYear = "Graduation date cannot be in the future";
		}
	}

	return errors;
};

// Utility functions
export const convertToDateFormat = (dateString) => {
	if (!dateString) return "";

	try {
		const date = new Date(dateString);
		if (isNaN(date.getTime())) return "";

		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const day = String(date.getDate()).padStart(2, "0");

		return `${year}-${month}-${day}`;
	} catch (error) {
		console.error("Error converting date:", error);
		return "";
	}
};

export const formatDateRange = (startDate, endDate) => {
	try {
		const start = new Date(startDate).getFullYear();
		const end = new Date(endDate).getFullYear();

		return `${start} - ${end}`;
	} catch (error) {
		console.error("Error formatting date range:", error);
		return "Invalid Date Range";
	}
};

export const formatSingleDate = (dateString) => {
	try {
		return new Date(dateString).getFullYear();
	} catch (error) {
		console.error("Error formatting date:", error);
		return "Invalid Date";
	}
};
