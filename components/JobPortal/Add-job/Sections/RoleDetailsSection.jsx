"use client";

import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const roleOptions = [
	{ value: "full-stack-developer", label: "Full Stack Developer" },
	{ value: "frontend-developer", label: "Frontend Developer" },
	{ value: "backend-developer", label: "Backend Developer" },
	{ value: "data-scientist", label: "Data Scientist" },
	{ value: "devops-engineer", label: "DevOps Engineer" },
	{ value: "mobile-developer", label: "Mobile Developer" },
];

const employmentTypeOptions = [
	{ value: "full-time", label: "Full Time" },
	{ value: "part-time", label: "Part Time" },
	{ value: "contract", label: "Contract" },
	{ value: "internship", label: "Internship" },
	{ value: "internship-with-ppo", label: "Internship with PPO" },
];

const industryOptions = [
	{ value: "it", label: "IT" },
	{ value: "finance", label: "Finance" },
	{ value: "healthcare", label: "Healthcare" },
	{ value: "education", label: "Education" },
	{ value: "e-commerce", label: "E-commerce" },
];

const departmentOptions = [
	{ value: "engineering", label: "Engineering" },
	{ value: "product-development", label: "Product Development" },
	{ value: "it-support", label: "IT Support" },
	{ value: "data-science", label: "Data Science" },
];

const workModeOptions = [
	{ value: "remote", label: "Remote" },
	{ value: "hybrid", label: "Hybrid" },
	{ value: "onsite", label: "On-site" },
];

export default function RoleDetailsSection({
	formData,
	errors,
	onUpdateFormData,
}) {
	const handleChange = (field, value) => {
		onUpdateFormData("roleDetails", {
			...formData.roleDetails,
			[field]: value,
		});
	};

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<h2 className="text-xl font-semibold mb-6">Role Details</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<Label htmlFor="role" className="font-semibold">
						Role <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.roleDetails.role}
						onValueChange={(value) => handleChange("role", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
								errors["roleDetails.role"] ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Role" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{roleOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors["roleDetails.role"] && (
						<p className="text-red-400 text-sm mt-1">
							{errors["roleDetails.role"]}
						</p>
					)}
				</div>

				<div>
					<Label htmlFor="employmentType" className="font-semibold">
						Employment Type <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.roleDetails.employmentType}
						onValueChange={(value) => handleChange("employmentType", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
								errors["roleDetails.employmentType"] ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Employment Type" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{employmentTypeOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors["roleDetails.employmentType"] && (
						<p className="text-red-400 text-sm mt-1">
							{errors["roleDetails.employmentType"]}
						</p>
					)}
				</div>

				<div>
					<Label htmlFor="industry" className="font-semibold">
						Industry
					</Label>
					<Select
						value={formData.roleDetails.industry}
						onValueChange={(value) => handleChange("industry", value)}
					>
						<SelectTrigger className="mt-1 bg-[var(--background-secondary)] border-white/20">
							<SelectValue placeholder="Select Industry" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{industryOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				<div>
					<Label htmlFor="department" className="font-semibold">
						Department
					</Label>
					<Select
						value={formData.roleDetails.department}
						onValueChange={(value) => handleChange("department", value)}
					>
						<SelectTrigger className="mt-1 bg-[var(--background-secondary)] border-white/20">
							<SelectValue placeholder="Select Department" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{departmentOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				<div>
					<Label htmlFor="workMode" className="font-semibold">
						Work Mode
					</Label>
					<Select
						value={formData.roleDetails.workMode}
						onValueChange={(value) => handleChange("workMode", value)}
					>
						<SelectTrigger className="mt-1 bg-[var(--background-secondary)] border-white/20">
							<SelectValue placeholder="Select Work Mode" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{workModeOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>
		</div>
	);
}
