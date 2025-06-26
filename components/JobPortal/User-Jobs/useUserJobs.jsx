"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

// Mock data based on your provided data structure
const generateMyJobs = () => [
	{
		_id: "67a9eaceb2a6832557567f3b",
		title: "Node Js Developer",
		experience: "1 years Experience",
		salary: "4-6 LPA",
		location: "bangalore",
		skills: [
			{ skill: "Node Js", isPreferred: false },
			{ skill: "No-SQL", isPreferred: false },
			{ skill: "SQL", isPreferred: false },
			{ skill: "React", isPreferred: false },
			{ skill: "Next.js", isPreferred: false },
			{ skill: "GraphQL", isPreferred: false },
		],
		companyDetails: {
			company: "Capital Hub",
			logo: "/placeholder.svg?height=40&width=40",
			noOfEmployees: 14,
		},
		jobDescription: [
			"Strong experience in Node.js, JavaScript, HTML, CSS, and modern front-end frameworks (React, Angular, etc.).",
		],
		openings: 2,
		applicants: [],
		isActive: true,
		createdAt: "2025-02-10T12:02:22.335Z",
	},
	{
		_id: "67a9edbdb2a6832557567ff0",
		title: "Mern Stack Developer",
		experience: "1 years Experience",
		salary: "6-8 LPA",
		location: "bangalore",
		skills: [
			{ skill: "Node Js", isPreferred: true },
			{ skill: "React", isPreferred: true },
			{ skill: "Next.js", isPreferred: false },
			{ skill: "Redux", isPreferred: true },
			{ skill: "No-SQL", isPreferred: true },
			{ skill: "SQL", isPreferred: false },
			{ skill: "AWS", isPreferred: false },
			{ skill: "Docker", isPreferred: false },
		],
		companyDetails: {
			company: "Capital Hub",
			logo: "/placeholder.svg?height=40&width=40",
			noOfEmployees: 14,
		},
		jobDescription: [
			"Develop, maintain, and optimize web applications using the MERN stack (MongoDB, Express.js, React.js, and Node.js).",
		],
		openings: 5,
		applicants: [],
		isActive: true,
		createdAt: "2025-02-10T12:14:53.551Z",
	},
	{
		_id: "67a9eef6b2a683255756805e",
		title: "Full Stack Developer",
		experience: "2-3 years Experience",
		salary: "8-12 LPA",
		location: "bangalore",
		skills: [
			{ skill: "React", isPreferred: true },
			{ skill: "Node.js", isPreferred: true },
			{ skill: "TypeScript", isPreferred: false },
			{ skill: "MongoDB", isPreferred: true },
			{ skill: "AWS", isPreferred: false },
		],
		companyDetails: {
			company: "Capital Hub",
			logo: "/placeholder.svg?height=40&width=40",
			noOfEmployees: 14,
		},
		jobDescription: [
			"Looking for experienced full stack developers to join our growing team.",
		],
		openings: 3,
		applicants: [],
		isActive: true,
		createdAt: "2025-02-09T10:20:06.301Z",
	},
];

const generateSavedJobs = () => [
	{
		_id: "67ab2e0f50a39026046af65d",
		title: "Software Developer (Flutter/MERN STACK)",
		experience: "2 years Experience",
		salary: "10-12 LPA",
		location: "gurgaon",
		skills: [
			{ skill: "Next.js", isPreferred: false },
			{ skill: "React", isPreferred: false },
			{ skill: "Redux", isPreferred: false },
			{ skill: "Node Js", isPreferred: false },
			{ skill: "AWS", isPreferred: false },
			{ skill: "No-SQL", isPreferred: false },
		],
		companyDetails: {
			company: "MediBank",
			logo: "/placeholder.svg?height=40&width=40",
			noOfEmployees: 10,
		},
		jobDescription: [
			"Looking for 2024/23 Graduates with Experience in Either MERN STACK OR FLUTTER APP DEVELOPMENT.",
		],
		openings: 5,
		applicants: [],
		isActive: true,
		createdAt: "2025-02-11T11:01:35.095Z",
	},
	{
		_id: "67a9eaceb2a6832557567f3c",
		title: "Frontend Developer",
		experience: "1-3 years Experience",
		salary: "6-10 LPA",
		location: "mumbai",
		skills: [
			{ skill: "React", isPreferred: true },
			{ skill: "JavaScript", isPreferred: true },
			{ skill: "CSS", isPreferred: false },
			{ skill: "HTML", isPreferred: false },
			{ skill: "Redux", isPreferred: false },
		],
		companyDetails: {
			company: "Tech Corp",
			logo: "/placeholder.svg?height=40&width=40",
			noOfEmployees: 50,
		},
		jobDescription: [
			"Looking for passionate frontend developers to build amazing user experiences.",
		],
		openings: 2,
		applicants: [],
		isActive: true,
		createdAt: "2025-02-08T14:30:22.335Z",
	},
];

export function useUserJobs() {
	const [activeTab, setActiveTab] = useState("myJobs");
	const [myJobs, setMyJobs] = useState([]);
	const [savedJobs, setSavedJobs] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchJobs = async () => {
			setIsLoading(true);
			try {
				// Simulate API call
				await new Promise((resolve) => setTimeout(resolve, 1000));

				if (activeTab === "myJobs") {
					setMyJobs(generateMyJobs());
				} else {
					setSavedJobs(generateSavedJobs());
				}
			} catch (error) {
				console.error("Error fetching jobs:", error);
				toast.error("Failed to fetch jobs");
			} finally {
				setIsLoading(false);
			}
		};

		fetchJobs();
	}, [activeTab]);

	const handleSaveJob = async (jobId) => {
		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 500));
		return Promise.resolve();
	};

	const handleDeleteJob = async (jobId) => {
		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 500));

		if (activeTab === "myJobs") {
			setMyJobs((prev) => prev.filter((job) => job._id !== jobId));
		} else {
			setSavedJobs((prev) => prev.filter((job) => job._id !== jobId));
		}

		return Promise.resolve();
	};

	const jobs = activeTab === "myJobs" ? myJobs : savedJobs;

	return {
		activeTab,
		jobs,
		isLoading,
		setActiveTab,
		handleSaveJob,
		handleDeleteJob,
	};
}
