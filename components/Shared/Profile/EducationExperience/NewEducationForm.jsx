"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Save, X, Upload } from "lucide-react";
import { toast } from "react-hot-toast";
import {
	useEducationExperience,
	validateEducation,
	convertToDateFormat,
} from "@/components/Shared/Profile/EducationExperience/useEducationExperience.jsx";

const emptyEducation = {
	schoolName: "",
	course: "",
	location: "",
	passoutYear: "",
	description: "",
	logo: "/placeholder.svg?height=40&width=40",
};

export default function NewEducationForm({ onClose }) {
	const [formData, setFormData] = useState(emptyEducation);
	const [errors, setErrors] = useState({});
	const [isLoading, setIsLoading] = useState(false);
	const { addNewEducation } = useEducationExperience();

	const handleChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));

		// Clear error when user starts typing
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: "" }));
		}
	};

	const handleImageUpload = (e) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setFormData((prev) => ({ ...prev, logo: reader.result }));
			};
			reader.readAsDataURL(file);
		}
	};

	const handleSave = async () => {
		const validationErrors = validateEducation(formData);
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			toast.error("Please fill in all required fields");
			return;
		}

		setIsLoading(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			addNewEducation(formData);
			toast.success("Education added successfully");
			onClose();
		} catch (error) {
			console.error(error);
			toast.error("Failed to add education");
		} finally {
			setIsLoading(false);
		}
	};

	const handleCancel = () => {
		setFormData(emptyEducation);
		setErrors({});
		onClose();
	};

	return (
		<div className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-4">
			<div className="flex justify-between items-center">
				<h4 className="font-semibold text-white">Add New Education</h4>
				<Button size="sm" variant="ghost" onClick={handleCancel}>
					<X className="w-4 h-4" />
				</Button>
			</div>

			<div className="grid grid-cols-2 gap-3">
				<div>
					<Input
						placeholder="School/University *"
						value={formData.schoolName}
						onChange={(e) => handleChange("schoolName", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
					/>
					{errors.schoolName && (
						<p className="text-red-400 text-xs mt-1">{errors.schoolName}</p>
					)}
				</div>

				<div>
					<Input
						placeholder="Course/Degree *"
						value={formData.course}
						onChange={(e) => handleChange("course", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
					/>
					{errors.course && (
						<p className="text-red-400 text-xs mt-1">{errors.course}</p>
					)}
				</div>

				<div>
					<Input
						placeholder="Location *"
						value={formData.location}
						onChange={(e) => handleChange("location", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
					/>
					{errors.location && (
						<p className="text-red-400 text-xs mt-1">{errors.location}</p>
					)}
				</div>

				<div>
					<Input
						type="date"
						placeholder="Graduation Year *"
						value={
							formData.passoutYear
								? convertToDateFormat(formData.passoutYear)
								: ""
						}
						onChange={(e) => handleChange("passoutYear", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
					/>
					{errors.passoutYear && (
						<p className="text-red-400 text-xs mt-1">{errors.passoutYear}</p>
					)}
				</div>
			</div>

			<Textarea
				placeholder="Description"
				value={formData.description}
				onChange={(e) => handleChange("description", e.target.value)}
				className="bg-[var(--background-tertiary)] border-white/20"
			/>

			<div className="space-y-2">
				<label className="text-sm text-slate-300">School Logo</label>
				<div className="flex items-center gap-3">
					<img
						src={formData.logo || "/placeholder.svg"}
						alt="Logo preview"
						className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
					/>
					<label className="flex items-center gap-2 px-3 py-2 bg-[var(--background-tertiary)] rounded-lg cursor-pointer hover:bg-[var(--background-primary)] transition-colors">
						<Upload className="w-4 h-4" />
						<span className="text-sm">Upload Logo</span>
						<input
							type="file"
							accept="image/*"
							onChange={handleImageUpload}
							className="hidden"
						/>
					</label>
				</div>
			</div>

			<div className="flex gap-2 pt-2">
				<Button
					onClick={handleSave}
					disabled={isLoading}
					className="flex-1 bg-orange-600 hover:bg-orange-700"
				>
					{isLoading ? (
						<>
							<div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
							Saving...
						</>
					) : (
						<>
							<Save className="w-4 h-4 mr-2" />
							Save Education
						</>
					)}
				</Button>
				<Button
					variant="outline"
					onClick={handleCancel}
					className="border-slate-600"
				>
					Cancel
				</Button>
			</div>
		</div>
	);
}
