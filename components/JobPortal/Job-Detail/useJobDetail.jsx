"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

// Mock job detail data
const generateJobDetail = (jobId) => {
	const companies = [
		{
			name: "Google",
			logo: "/placeholder.svg?height=40&width=40",
			sector: "Technology",
			employees: "100,000+",
		},
		{
			name: "Microsoft",
			logo: "/placeholder.svg?height=40&width=40",
			sector: "Technology",
			employees: "200,000+",
		},
		{
			name: "Amazon",
			logo: "/placeholder.svg?height=40&width=40",
			sector: "E-commerce",
			employees: "1,500,000+",
		},
	];

	const company = companies[Math.floor(Math.random() * companies.length)];

	return {
		id: jobId,
		title: "Mern Stack Developer",
		company: company.name,
		logo: company.logo,
		sector: company.sector,
		employees: company.employees,
		experience: "1 years Experience",
		salary: "6-8 LPA",
		location: "bangalore",
		description:
			"Develop, maintain, and optimize web applications using the MERN stack (MongoDB, Express.js, React.js, and Node.js). Work with a dynamic team to build scalable web applications.",
		skills: [
			"Node.js",
			"SQL",
			"Next.js",
			"Docker",
			"Redux",
			"GraphQL",
			"React",
			"No-SQL",
		],
		postedDays: Math.floor(Math.random() * 30) + 1,
		workMode: "Remote",
		employmentType: "Full-time",
		openings: "3 Openings",
	};
};

export function useJobDetail(jobId) {
	const [job, setJob] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isApplying, setIsApplying] = useState(false);
	const [isSaving, setIsSaving] = useState(false);

	useEffect(() => {
		const fetchJob = async () => {
			setIsLoading(true);
			try {
				// Simulate API call
				await new Promise((resolve) => setTimeout(resolve, 1000));
				const jobData = generateJobDetail(jobId);
				setJob(jobData);
			} catch (error) {
				console.error("Error fetching job:", error);
				toast.error("Failed to load job details");
			} finally {
				setIsLoading(false);
			}
		};

		if (jobId) {
			fetchJob();
		}
	}, [jobId]);

	const handleApply = async () => {
		setIsApplying(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1500));
			toast.success("Application submitted successfully!");
		} catch (error) {
			toast.error("Failed to submit application");
		} finally {
			setIsApplying(false);
		}
	};

	const handleSave = async () => {
		setIsSaving(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 500));
			toast.success("Job saved successfully!");
		} catch (error) {
			toast.error("Failed to save job");
		} finally {
			setIsSaving(false);
		}
	};

	return {
		job,
		isLoading,
		handleApply,
		handleSave,
		isApplying,
		isSaving,
	};
}
