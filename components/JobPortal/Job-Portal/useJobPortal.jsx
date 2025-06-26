"use client";

import { useState, useMemo, useEffect } from "react";

// Mock jobs data
const generateMockJobs = () => {
	const companies = [
		{
			name: "Google",
			logo: "/placeholder.svg?height=40&width=40",
			rating: "4.5",
		},
		{
			name: "Microsoft",
			logo: "/placeholder.svg?height=40&width=40",
			rating: "4.3",
		},
		{
			name: "Amazon",
			logo: "/placeholder.svg?height=40&width=40",
			rating: "4.1",
		},
		{
			name: "Meta",
			logo: "/placeholder.svg?height=40&width=40",
			rating: "4.2",
		},
		{
			name: "Apple",
			logo: "/placeholder.svg?height=40&width=40",
			rating: "4.4",
		},
		{
			name: "Netflix",
			logo: "/placeholder.svg?height=40&width=40",
			rating: "4.0",
		},
	];

	const roles = [
		"Frontend Developer",
		"Backend Developer",
		"Full Stack Developer",
		"Data Scientist",
		"DevOps Engineer",
		"Mobile Developer",
		"UI/UX Designer",
		"Product Manager",
	];

	const locations = [
		"Bangalore",
		"Mumbai",
		"Delhi",
		"Hyderabad",
		"Chennai",
		"Pune",
	];
	const experiences = ["0-1 Years", "1-3 Years", "3-5 Years", "5-10 Years"];
	const salaries = ["5-10 LPA", "10-15 LPA", "15-25 LPA", "25-40 LPA"];

	const skills = [
		["React", "JavaScript", "CSS", "HTML"],
		["Node.js", "Express", "MongoDB", "SQL"],
		["Python", "Django", "PostgreSQL", "Redis"],
		["Java", "Spring", "MySQL", "AWS"],
		["React Native", "Flutter", "iOS", "Android"],
		["Figma", "Sketch", "Adobe XD", "Prototyping"],
	];

	return Array.from({ length: 50 }, (_, index) => {
		const company = companies[Math.floor(Math.random() * companies.length)];
		const role = roles[Math.floor(Math.random() * roles.length)];
		const location = locations[Math.floor(Math.random() * locations.length)];
		const experience =
			experiences[Math.floor(Math.random() * experiences.length)];
		const salary = salaries[Math.floor(Math.random() * salaries.length)];
		const skillSet = skills[Math.floor(Math.random() * skills.length)];

		return {
			id: index + 1,
			title: role,
			company: company.name,
			logo: company.logo,
			rating: company.rating,
			reviews: Math.floor(Math.random() * 10000) + 1000,
			experience,
			salary,
			location,
			description: `Looking for experienced ${role.toLowerCase()} to join our dynamic team. Great opportunity for growth and learning.`,
			skills: skillSet,
			postedDays: Math.floor(Math.random() * 30) + 1,
			workMode: ["Remote", "Hybrid", "On-site"][Math.floor(Math.random() * 3)],
			employmentType: ["Full-time", "Part-time", "Contract"][
				Math.floor(Math.random() * 3)
			],
		};
	});
};

const JOBS_PER_PAGE = 10;

export function useJobPortal() {
	const [jobs, setJobs] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [filters, setFilters] = useState({});
	const [searchQuery, setSearchQuery] = useState({});
	const [isLoading, setIsLoading] = useState(true);
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	// Initialize jobs
	useEffect(() => {
		const timer = setTimeout(() => {
			setJobs(generateMockJobs());
			setIsLoading(false);
		}, 1000);

		return () => clearTimeout(timer);
	}, []);

	// Filter jobs based on search and filters
	const filteredJobs = useMemo(() => {
		let filtered = jobs;

		// Apply search filters
		if (searchQuery.title) {
			filtered = filtered.filter(
				(job) =>
					job.title.toLowerCase().includes(searchQuery.title.toLowerCase()) ||
					job.company.toLowerCase().includes(searchQuery.title.toLowerCase()) ||
					job.skills.some((skill) =>
						skill.toLowerCase().includes(searchQuery.title.toLowerCase())
					)
			);
		}

		if (searchQuery.location) {
			filtered = filtered.filter((job) =>
				job.location.toLowerCase().includes(searchQuery.location.toLowerCase())
			);
		}

		// Apply other filters
		Object.entries(filters).forEach(([filterType, values]) => {
			if (values && values.length > 0) {
				filtered = filtered.filter((job) => {
					switch (filterType) {
						case "role":
							return values.includes(job.title);
						case "experience":
							return values.includes(job.experience);
						case "location":
							return values.includes(job.location);
						case "salary":
							return values.includes(job.salary);
						case "workMode":
							return values.includes(job.workMode);
						case "employmentType":
							return values.includes(job.employmentType);
						default:
							return true;
					}
				});
			}
		});

		return filtered;
	}, [jobs, searchQuery, filters]);

	// Paginate filtered jobs
	const paginatedJobs = useMemo(() => {
		const startIndex = (currentPage - 1) * JOBS_PER_PAGE;
		const endIndex = startIndex + JOBS_PER_PAGE;
		return filteredJobs.slice(startIndex, endIndex);
	}, [filteredJobs, currentPage]);

	const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE);

	// Reset to first page when filters change
	useEffect(() => {
		setCurrentPage(1);
	}, [filters, searchQuery]);

	const handleSearch = (query) => {
		setSearchQuery(query);
	};

	const handleApplyFilters = (newFilters) => {
		setFilters(newFilters);
		setIsSidebarOpen(false);
	};

	const handleSaveJob = async (jobId) => {
		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 500));
		return Promise.resolve();
	};

	const toggleSidebar = () => {
		setIsSidebarOpen(!isSidebarOpen);
	};

	return {
		jobs,
		filteredJobs: paginatedJobs,
		currentPage,
		totalPages,
		filters,
		isLoading,
		isSidebarOpen,
		setCurrentPage,
		handleSearch,
		handleApplyFilters,
		handleSaveJob,
		toggleSidebar,
	};
}
