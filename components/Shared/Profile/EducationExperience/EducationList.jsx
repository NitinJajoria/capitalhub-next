"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Trash2, Upload, AlertCircle } from "lucide-react";
import { toast } from "react-hot-toast";
import {
	useEducationExperience,
	convertToDateFormat,
	formatSingleDate,
} from "@/components/Shared/Profile/EducationExperience/useEducationExperience.jsx";

export default function EducationList({ education, isEditing }) {
	const { updateEducation, removeEducation, deleteEducationById } =
		useEducationExperience();

	const handleImageUpload = (e, eduId) => {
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
				updateEducation(eduId, "logo", reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	const handleDeleteEducation = async (edu) => {
		if (
			window.confirm(
				`Are you sure you want to delete your education from ${edu.schoolName}?`
			)
		) {
			try {
				if (edu._id) {
					await deleteEducationById(edu._id);
				} else {
					// For local entries that haven't been saved yet
					removeEducation(edu.id);
				}
			} catch (error) {
				// Error is already handled in the hook
			}
		}
	};

	if (!education || education.length === 0) {
		return (
			<div className="text-center py-8">
				<div className="text-muted-foreground mb-2">No education added yet</div>
				<p className="text-sm text-muted-foreground">
					Click the + button to add your educational background
				</p>
			</div>
		);
	}

	return (
		<AnimatePresence>
			{education.map((edu, index) => (
				<motion.div
					key={index}
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "auto" }}
					exit={{ opacity: 0, height: 0 }}
					className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-3"
				>
					{isEditing ? (
						<div className="space-y-3">
							<div className="flex justify-between items-start">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
									<Input
										placeholder="School/University *"
										value={edu.schoolName || ""}
										onChange={(e) =>
											updateEducation(
												edu._id || edu.id,
												"schoolName",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Course/Degree *"
										value={edu.course || ""}
										onChange={(e) =>
											updateEducation(
												edu._id || edu.id,
												"course",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Location *"
										value={edu.location || ""}
										onChange={(e) =>
											updateEducation(
												edu._id || edu.id,
												"location",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										type="date"
										placeholder="Graduation Date *"
										value={convertToDateFormat(edu.passoutYear)}
										onChange={(e) =>
											updateEducation(
												edu._id || edu.id,
												"passoutYear",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
								</div>
								<Button
									size="sm"
									variant="destructive"
									onClick={() => handleDeleteEducation(edu)}
									className="ml-2 cursor-pointer"
								>
									<Trash2 className="w-4 h-4" />
								</Button>
							</div>

							<Textarea
								placeholder="Description"
								value={edu.description || ""}
								onChange={(e) =>
									updateEducation(
										edu._id || edu.id,
										"description",
										e.target.value
									)
								}
								className="bg-[var(--background-tertiary)] border-white/20"
								rows={3}
							/>

							<div className="flex items-center gap-3">
								<img
									src={edu.logo || "/placeholder.svg"}
									alt="School Logo"
									className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
								/>
								<label className="flex items-center gap-2 px-3 py-2 bg-[var(--background-tertiary)] rounded-lg cursor-pointer hover:bg-[var(--background-primary)] transition-colors">
									<Upload className="w-4 h-4" />
									<span className="text-sm">Change Logo</span>
									<input
										type="file"
										accept="image/*"
										onChange={(e) => handleImageUpload(e, edu._id || edu.id)}
										className="hidden"
									/>
								</label>
							</div>

							{/* Validation warnings */}
							{(!edu.schoolName || !edu.course || !edu.location) && (
								<Alert variant="destructive">
									<AlertCircle className="h-4 w-4" />
									<AlertDescription>
										Please fill in all required fields (School, Course,
										Location)
									</AlertDescription>
								</Alert>
							)}
						</div>
					) : (
						<div className="flex items-start gap-4">
							<img
								src={edu.educationLogo || "/placeholder.svg"}
								alt={edu.educationSchool || "School"}
								className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
							/>
							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h4 className="font-semibold text-white">
											{edu.educationSchool || "School Name"}
										</h4>
										<p className="text-sm text-muted-foreground">
											{edu.educationLocation || "Location"}
										</p>
									</div>
									{edu.educationPassoutDate && (
										<Badge
											variant="secondary"
											className="bg-[var(--background-tertiary)] text-white"
										>
											{edu.educationPassoutDate}
										</Badge>
									)}
								</div>
								<p className="text-orange-400 font-medium mt-1">
									{edu.educationCourse || "Course"}
								</p>
								{edu.educationDescription && (
									<p className="text-sm text-muted-foreground mt-2 leading-relaxed">
										{edu.educationDescription}
									</p>
								)}
							</div>
						</div>
					)}
				</motion.div>
			))}
		</AnimatePresence>
	);
}
