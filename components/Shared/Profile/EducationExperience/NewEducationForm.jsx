"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Save, X, Upload, Loader2 } from "lucide-react";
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
	logo: "",
};

export default function NewEducationForm({ onClose }) {
	const [formData, setFormData] = useState(emptyEducation);
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);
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
			// Validate file size (max 5MB)
			if (file.size > 5 * 1024 * 1024) {
				toast.error("Image size should be less than 5MB");
				return;
			}

			// Validate file type
			if (!file.type.startsWith("image/")) {
				toast.error("Please select a valid image file");
				return;
			}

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
			toast.error("Please fix the errors before saving");
			return;
		}

		setIsSubmitting(true);
		try {
			await addNewEducation(formData);
			onClose();
		} catch (error) {
			// Error is already handled in the hook
		} finally {
			setIsSubmitting(false);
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
				<Button
					size="sm"
					variant="ghost"
					onClick={handleCancel}
					disabled={isSubmitting}
				>
					<X className="w-4 h-4" />
				</Button>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
				<div>
					<Input
						placeholder="School/University *"
						value={formData.schoolName}
						onChange={(e) => handleChange("schoolName", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
						disabled={isSubmitting}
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
						disabled={isSubmitting}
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
						disabled={isSubmitting}
					/>
					{errors.location && (
						<p className="text-red-400 text-xs mt-1">{errors.location}</p>
					)}
				</div>

				<div>
					<Input
						type="date"
						placeholder="Graduation Date *"
						value={convertToDateFormat(formData.passoutYear)}
						onChange={(e) => handleChange("passoutYear", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
						disabled={isSubmitting}
					/>
					{errors.passoutYear && (
						<p className="text-red-400 text-xs mt-1">{errors.passoutYear}</p>
					)}
				</div>
			</div>

			<Textarea
				placeholder="Description (Optional)"
				value={formData.description}
				onChange={(e) => handleChange("description", e.target.value)}
				className="bg-[var(--background-tertiary)] border-white/20"
				rows={3}
				disabled={isSubmitting}
			/>

			<div className="space-y-2">
				<label className="text-sm text-slate-300">School Logo (Optional)</label>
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
							disabled={isSubmitting}
						/>
					</label>
				</div>
			</div>

			<div className="flex gap-2 pt-2">
				<Button
					onClick={handleSave}
					disabled={isSubmitting}
					className="flex-1 bg-orange-600 hover:bg-orange-700 cursor-pointer"
				>
					{isSubmitting ? (
						<>
							<Loader2 className="w-4 h-4 animate-spin mr-2" />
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
					className="border-slate-600 cursor-pointer bg-transparent"
					disabled={isSubmitting}
				>
					Cancel
				</Button>
			</div>
		</div>
	);
}
