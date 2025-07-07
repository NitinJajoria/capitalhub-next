"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Save, X, Upload, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import {
	useEducationExperience,
	validateExperience,
	convertToDateFormat,
} from "@/components/Shared/Profile/EducationExperience/useEducationExperience.jsx";

const emptyExperience = {
	companyName: "",
	role: "",
	location: "",
	experienceDuration: { startYear: "", endYear: "" },
	description: "",
	logo: "",
};

export default function NewExperienceForm({ onClose }) {
	const [formData, setFormData] = useState(emptyExperience);
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const { addNewExperience } = useEducationExperience();

	const handleChange = (field, value) => {
		if (field === "experienceDuration") {
			setFormData((prev) => ({
				...prev,
				experienceDuration: { ...prev.experienceDuration, ...value },
			}));
		} else {
			setFormData((prev) => ({ ...prev, [field]: value }));
		}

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
		const validationErrors = validateExperience(formData);
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			toast.error("Please fix the errors before saving");
			return;
		}

		setIsSubmitting(true);
		try {
			await addNewExperience(formData);
			onClose();
		} catch (error) {
			// Error is already handled in the hook
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleCancel = () => {
		setFormData(emptyExperience);
		setErrors({});
		onClose();
	};

	return (
		<div className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-4">
			<div className="flex justify-between items-center">
				<h4 className="font-semibold text-white">Add New Experience</h4>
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
						placeholder="Company Name *"
						value={formData.companyName}
						onChange={(e) => handleChange("companyName", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
						disabled={isSubmitting}
					/>
					{errors.companyName && (
						<p className="text-red-400 text-xs mt-1">{errors.companyName}</p>
					)}
				</div>

				<div>
					<Input
						placeholder="Role *"
						value={formData.role}
						onChange={(e) => handleChange("role", e.target.value)}
						className="bg-[var(--background-tertiary)] border-white/20"
						disabled={isSubmitting}
					/>
					{errors.role && (
						<p className="text-red-400 text-xs mt-1">{errors.role}</p>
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

				<div className="flex gap-2">
					<div className="flex-1">
						<Input
							type="date"
							placeholder="Start Date *"
							value={convertToDateFormat(formData.experienceDuration.startYear)}
							onChange={(e) =>
								handleChange("experienceDuration", {
									startYear: e.target.value,
								})
							}
							className="bg-[var(--background-tertiary)] border-white/20"
							disabled={isSubmitting}
						/>
						{errors.startYear && (
							<p className="text-red-400 text-xs mt-1">{errors.startYear}</p>
						)}
					</div>
					<div className="flex-1">
						<Input
							type="date"
							placeholder="End Date *"
							value={convertToDateFormat(formData.experienceDuration.endYear)}
							onChange={(e) =>
								handleChange("experienceDuration", { endYear: e.target.value })
							}
							className="bg-[var(--background-tertiary)] border-white/20"
							disabled={isSubmitting}
						/>
						{errors.endYear && (
							<p className="text-red-400 text-xs mt-1">{errors.endYear}</p>
						)}
					</div>
				</div>
			</div>

			{errors.dateRange && (
				<Alert variant="destructive">
					<AlertCircle className="h-4 w-4" />
					<AlertDescription>{errors.dateRange}</AlertDescription>
				</Alert>
			)}

			<Textarea
				placeholder="Description (Optional)"
				value={formData.description}
				onChange={(e) => handleChange("description", e.target.value)}
				className="bg-[var(--background-tertiary)] border-white/20"
				rows={3}
				disabled={isSubmitting}
			/>

			<div className="space-y-2">
				<label className="text-sm text-slate-300">
					Company Logo (Optional)
				</label>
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
							Save Experience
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
