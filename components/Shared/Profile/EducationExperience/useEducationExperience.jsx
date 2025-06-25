"use client";

import { useState, useCallback } from "react";
import { toast } from "react-hot-toast";

const initialExperience = {
	id: 1,
	companyName: "Capital Hub",
	role: "Full Stack Developer",
	location: "Bengaluru",
	experienceDuration: { startYear: "2024-01-01", endYear: "2025-01-01" },
	description: "Working on full stack development projects",
	logo: "/placeholder.svg?height=40&width=40",
};

const initialEducation = {
	id: 1,
	schoolName: "Delhi Technological University (DTU)",
	course: "B.Tech Mechanical Engineering",
	location: "Rohini Sec-16, Delhi",
	passoutYear: "2021-06-01",
	description:
		"Studied mechanical engineering with a focus on design and 3D Modelling on SolidWorks.",
	logo: "/placeholder.svg?height=40&width=40",
};

export function useEducationExperience() {
	const [experiences, setExperiences] = useState([initialExperience]);
	const [education, setEducation] = useState([initialEducation]);
	const [isEditingExp, setIsEditingExp] = useState(false);
	const [isEditingEdu, setIsEditingEdu] = useState(false);
	const [showNewExpForm, setShowNewExpForm] = useState(false);
	const [showNewEduForm, setShowNewEduForm] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const updateExperience = useCallback((id, field, value) => {
		setExperiences((prev) =>
			prev.map((exp) => {
				if (exp.id === id) {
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

	const updateEducation = useCallback((id, field, value) => {
		setEducation((prev) =>
			prev.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu))
		);
	}, []);

	const removeExperience = useCallback((id) => {
		setExperiences((prev) => prev.filter((exp) => exp.id !== id));
	}, []);

	const removeEducation = useCallback((id) => {
		setEducation((prev) => prev.filter((edu) => edu.id !== id));
	}, []);

	const addNewExperience = useCallback((newExp) => {
		setExperiences((prev) => [{ ...newExp, id: Date.now() }, ...prev]);
	}, []);

	const addNewEducation = useCallback((newEdu) => {
		setEducation((prev) => [{ ...newEdu, id: Date.now() }, ...prev]);
	}, []);

	const handleSaveExisting = useCallback(async () => {
		setIsLoading(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			setIsEditingExp(false);
			setIsEditingEdu(false);
			toast.success("Changes saved successfully");
		} catch (error) {
			console.error(error);
			toast.error("Failed to save changes");
		} finally {
			setIsLoading(false);
		}
	}, []);

	return {
		experiences,
		education,
		isEditingExp,
		isEditingEdu,
		showNewExpForm,
		showNewEduForm,
		isLoading,
		setIsEditingExp,
		setIsEditingEdu,
		setShowNewExpForm,
		setShowNewEduForm,
		updateExperience,
		updateEducation,
		removeExperience,
		removeEducation,
		addNewExperience,
		addNewEducation,
		handleSaveExisting,
	};
}

export const validateExperience = (data) => {
	const errors = {};

	if (!data.companyName) errors.companyName = "Company name is required";
	if (!data.role) errors.role = "Role is required";
	if (!data.location) errors.location = "Location is required";
	if (!data.experienceDuration.startYear)
		errors.startYear = "Start year is required";
	if (!data.experienceDuration.endYear) errors.endYear = "End year is required";

	return errors;
};

export const validateEducation = (data) => {
	const errors = {};

	if (!data.schoolName) errors.schoolName = "School name is required";
	if (!data.course) errors.course = "Course is required";
	if (!data.location) errors.location = "Location is required";
	if (!data.passoutYear) errors.passoutYear = "Graduation year is required";

	return errors;
};

export const convertToDateFormat = (dateString) => {
	if (!dateString) return "";

	const date = new Date(dateString);
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");

	return `${year}-${month}-${day}`;
};

export const formatDateRange = (startDate, endDate) => {
	const start = new Date(startDate).getFullYear();
	const end = new Date(endDate).getFullYear();

	return `${start} - ${end}`;
};
