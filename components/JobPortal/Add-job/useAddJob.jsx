"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

// Mock companies data
const generateCompanies = () => [
	{ _id: "66a4857467196821656cb3ab", name: "Capital Hub" },
	{ _id: "675ffcf46a8b62a3839e1bb2", name: "MediBank" },
	{ _id: "66b085281be8b0e6eeb0a626", name: "Capital Hub " },
	{ _id: "667d183cbc2f73c677ff2b64", name: "Corecogni" },
	{ _id: "667d2338ffd6dbfa582a4616", name: "Volopay" },
	{ _id: "6682a215e233b21acca0dff5", name: "Spherex " },
	{ _id: "6698d4db66d31d17e07e684b", name: "StockArise" },
	{ _id: "6698d57366d31d17e07e6850", name: "MedRec Hospital" },
	{ _id: "669e5558dc77a96c256dfb2c", name: "mypatta" },
	{ _id: "66a10491de75d33d60d4e4f1", name: "Above 40" },
];

const initialFormData = {
	title: "",
	roleDetails: {
		role: "",
		employmentType: "",
		industry: "",
		department: "",
		workMode: "",
	},
	jobDescription: [""],
	experience: "",
	education: "",
	location: "",
	salary: "",
	stipend: "",
	openings: "",
	skills: [],
	companyDetails: "",
	interviewDetails: {
		interviewDate: "",
		interviewTime: "",
		venue: "",
	},
	isActive: true,
};

export function useAddJob() {
	const [formData, setFormData] = useState(initialFormData);
	const [errors, setErrors] = useState({});
	const [companies, setCompanies] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const router = useRouter();

	useEffect(() => {
		const fetchCompanies = async () => {
			setIsLoading(true);
			try {
				// Simulate API call
				await new Promise((resolve) => setTimeout(resolve, 1000));
				setCompanies(generateCompanies());
			} catch (error) {
				console.error("Error fetching companies:", error);
				toast.error("Failed to load companies");
			} finally {
				setIsLoading(false);
			}
		};

		fetchCompanies();
	}, []);

	const validateForm = () => {
		const newErrors = {};

		// Required fields validation
		if (!formData.title) newErrors["title"] = "Job title is required";
		if (!formData.experience)
			newErrors["experience"] = "Experience is required";
		if (!formData.education) newErrors["education"] = "Education is required";
		if (!formData.location) newErrors["location"] = "Location is required";
		if (!formData.salary) newErrors["salary"] = "Salary is required";
		if (!formData.stipend) newErrors["stipend"] = "Stipend is required";
		if (!formData.openings)
			newErrors["openings"] = "Number of openings is required";
		if (!formData.companyDetails)
			newErrors["companyDetails"] = "Company is required";

		// Role details validation
		if (!formData.roleDetails.role)
			newErrors["roleDetails.role"] = "Role is required";
		if (!formData.roleDetails.employmentType)
			newErrors["roleDetails.employmentType"] = "Employment type is required";

		// Interview details validation
		if (!formData.interviewDetails.interviewDate)
			newErrors["interviewDetails.interviewDate"] =
				"Interview date is required";
		if (!formData.interviewDetails.interviewTime)
			newErrors["interviewDetails.interviewTime"] =
				"Interview time is required";

		// Job description validation
		if (formData.jobDescription.every((desc) => !desc.trim())) {
			newErrors["jobDescription"] =
				"At least one job description point is required";
		}

		// Skills validation
		if (formData.skills.length === 0) {
			newErrors["skills"] = "At least one skill is required";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const updateFormData = (field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));

		// Clear error when user starts typing
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: "" }));
		}
	};

	const handleSubmit = async (data) => {
		const isValid = validateForm();

		if (!isValid) {
			toast.error("Please fill in all required fields");
			return;
		}

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 2000));

			const submissionData = {
				...data,
				jobDescription: data.jobDescription.filter((desc) => desc.trim()),
				openings: Number.parseInt(data.openings),
				interviewDetails: {
					...data.interviewDetails,
					interviewDate: new Date(data.interviewDetails.interviewDate),
				},
			};

			console.log("Submitting job data:", submissionData);

			toast.success("Job listing created successfully!");
			router.push("/job-portal/jobs");
		} catch (error) {
			console.error("Error creating job:", error);
			toast.error("Failed to create job listing");
		}
	};

	const resetForm = () => {
		setFormData(initialFormData);
		setErrors({});
		toast.success("Form reset successfully");
	};

	return {
		formData,
		errors,
		companies,
		isLoading,
		handleSubmit,
		updateFormData,
		resetForm,
	};
}
