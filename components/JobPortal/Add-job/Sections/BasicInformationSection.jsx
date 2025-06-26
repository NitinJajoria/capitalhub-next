"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const experienceOptions = [
	{ value: "0-1 years", label: "0-1 Years" },
	{ value: "1-3 years", label: "1-3 Years" },
	{ value: "3-5 years", label: "3-5 Years" },
	{ value: "5-10 years", label: "5-10 Years" },
	{ value: "10+ years", label: "10+ Years" },
];

const educationOptions = [
	{ value: "any-graduate", label: "Any Graduate" },
	{ value: "btech", label: "B.Tech" },
	{ value: "mtech", label: "M.Tech" },
	{ value: "mba", label: "MBA" },
	{ value: "mca", label: "MCA" },
	{ value: "bca", label: "BCA" },
];

const locationOptions = [
	{ value: "bangalore", label: "Bangalore" },
	{ value: "mumbai", label: "Mumbai" },
	{ value: "delhi", label: "Delhi" },
	{ value: "hyderabad", label: "Hyderabad" },
	{ value: "chennai", label: "Chennai" },
	{ value: "pune", label: "Pune" },
];

const salaryOptions = [
	{ value: "0-5 LPA", label: "0-5 LPA" },
	{ value: "5-10 LPA", label: "5-10 LPA" },
	{ value: "10-15 LPA", label: "10-15 LPA" },
	{ value: "15-25 LPA", label: "15-25 LPA" },
	{ value: "25+ LPA", label: "25+ LPA" },
];

const stipendOptions = [
	{ value: "unpaid", label: "Unpaid" },
	{ value: "5k-10k", label: "5k-10k" },
	{ value: "10k-20k", label: "10k-20k" },
	{ value: "20k-30k", label: "20k-30k" },
	{ value: "30k+", label: "30k+" },
];

export default function BasicInformationSection({
	formData,
	errors,
	companies,
	onUpdateFormData,
}) {
	const handleChange = (field, value) => {
		onUpdateFormData(field, value);
	};

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<h2 className="text-xl font-semibold mb-6">Basic Information</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="md:col-span-2">
					<Label htmlFor="title" className="font-semibold">
						Job Title <span className="text-red-400">*</span>
					</Label>
					<Input
						id="title"
						value={formData.title}
						onChange={(e) => handleChange("title", e.target.value)}
						placeholder="Enter job title"
						className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
							errors.title ? "border-red-500" : ""
						}`}
					/>
					{errors.title && (
						<p className="text-red-400 text-sm mt-1">{errors.title}</p>
					)}
				</div>

				<div>
					<Label htmlFor="company" className="font-semibold">
						Company <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.companyDetails}
						onValueChange={(value) => handleChange("companyDetails", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
								errors.companyDetails ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Company" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{companies.map((company) => (
								<SelectItem
									key={company._id}
									value={company._id}
									className=" hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{company.name}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.companyDetails && (
						<p className="text-red-400 text-sm mt-1">{errors.companyDetails}</p>
					)}
				</div>

				<div>
					<Label htmlFor="experience" className="font-semibold">
						Experience <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.experience}
						onValueChange={(value) => handleChange("experience", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20  ${
								errors.experience ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Experience" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{experienceOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className=" hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.experience && (
						<p className="text-red-400 text-sm mt-1">{errors.experience}</p>
					)}
				</div>

				<div>
					<Label htmlFor="education" className="font-semibold">
						Education <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.education}
						onValueChange={(value) => handleChange("education", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20  ${
								errors.education ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Education" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{educationOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className=" hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.education && (
						<p className="text-red-400 text-sm mt-1">{errors.education}</p>
					)}
				</div>

				<div>
					<Label htmlFor="location" className="font-semibold">
						Location <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.location}
						onValueChange={(value) => handleChange("location", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20  ${
								errors.location ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Location" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{locationOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className=" hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.location && (
						<p className="text-red-400 text-sm mt-1">{errors.location}</p>
					)}
				</div>

				<div>
					<Label htmlFor="salary" className="font-semibold">
						Salary <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.salary}
						onValueChange={(value) => handleChange("salary", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20  ${
								errors.salary ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Salary Range" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{salaryOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className=" hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.salary && (
						<p className="text-red-400 text-sm mt-1">{errors.salary}</p>
					)}
				</div>

				<div>
					<Label htmlFor="stipend" className="font-semibold">
						Stipend <span className="text-red-400">*</span>
					</Label>
					<Select
						value={formData.stipend}
						onValueChange={(value) => handleChange("stipend", value)}
					>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20  ${
								errors.stipend ? "border-red-500" : ""
							}`}
						>
							<SelectValue placeholder="Select Stipend Range" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-secondary)] border-white/20">
							{stipendOptions.map((option) => (
								<SelectItem
									key={option.value}
									value={option.value}
									className=" hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.stipend && (
						<p className="text-red-400 text-sm mt-1">{errors.stipend}</p>
					)}
				</div>

				<div>
					<Label htmlFor="openings" className="font-semibold">
						Number of Openings <span className="text-red-400">*</span>
					</Label>
					<Input
						id="openings"
						type="number"
						min="1"
						value={formData.openings}
						onChange={(e) => handleChange("openings", e.target.value)}
						placeholder="Enter number of openings"
						className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
							errors.openings ? "border-red-500" : ""
						}`}
					/>
					{errors.openings && (
						<p className="text-red-400 text-sm mt-1">{errors.openings}</p>
					)}
				</div>
			</div>
		</div>
	);
}
