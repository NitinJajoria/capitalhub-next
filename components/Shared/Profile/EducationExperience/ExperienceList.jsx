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
	formatDateRange,
} from "@/components/Shared/Profile/EducationExperience/useEducationExperience.jsx";

export default function ExperienceList({ experiences, isEditing }) {
	const { updateExperience, removeExperience, deleteExperienceById } =
		useEducationExperience();

	const handleImageUpload = (e, expId) => {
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
				updateExperience(expId, "logo", reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	const handleDeleteExperience = async (exp) => {
		if (
			window.confirm(
				`Are you sure you want to delete your experience at ${exp.companyName}?`
			)
		) {
			try {
				if (exp._id) {
					await deleteExperienceById(exp._id);
				} else {
					// For local entries that haven't been saved yet
					removeExperience(exp.id);
				}
			} catch (error) {
				// Error is already handled in the hook
			}
		}
	};

	if (!experiences || experiences.length === 0) {
		return (
			<div className="text-center py-8">
				<div className="text-muted-foreground mb-2">
					No experience added yet
				</div>
				<p className="text-sm text-muted-foreground">
					Click the + button to add your first work experience
				</p>
			</div>
		);
	}

	return (
		<AnimatePresence>
			{experiences.map((exp, index) => (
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
										placeholder="Company Name *"
										value={exp.companyName || ""}
										onChange={(e) =>
											updateExperience(
												exp._id || exp.id,
												"companyName",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Role *"
										value={exp.role || ""}
										onChange={(e) =>
											updateExperience(
												exp._id || exp.id,
												"role",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Location *"
										value={exp.location || ""}
										onChange={(e) =>
											updateExperience(
												exp._id || exp.id,
												"location",
												e.target.value
											)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<div className="flex gap-2">
										<Input
											type="date"
											placeholder="Start Date"
											value={convertToDateFormat(
												exp.experienceDuration?.startYear
											)}
											onChange={(e) =>
												updateExperience(
													exp._id || exp.id,
													"experienceDuration",
													{
														...exp.experienceDuration,
														startYear: e.target.value,
													}
												)
											}
											className="bg-[var(--background-tertiary)] border-white/20"
										/>
										<Input
											type="date"
											placeholder="End Date"
											value={convertToDateFormat(
												exp.experienceDuration?.endYear
											)}
											onChange={(e) =>
												updateExperience(
													exp._id || exp.id,
													"experienceDuration",
													{
														...exp.experienceDuration,
														endYear: e.target.value,
													}
												)
											}
											className="bg-[var(--background-tertiary)] border-white/20"
										/>
									</div>
								</div>
								<Button
									size="sm"
									variant="destructive"
									onClick={() => handleDeleteExperience(exp)}
									className="ml-2 cursor-pointer"
								>
									<Trash2 className="w-4 h-4" />
								</Button>
							</div>

							<Textarea
								placeholder="Description"
								value={exp.description || ""}
								onChange={(e) =>
									updateExperience(
										exp._id || exp.id,
										"description",
										e.target.value
									)
								}
								className="bg-[var(--background-tertiary)] border-white/20"
								rows={3}
							/>

							<div className="flex items-center gap-3">
								<img
									src={exp.logo || "/placeholder.svg"}
									alt="Company Logo"
									className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
								/>
								<label className="flex items-center gap-2 px-3 py-2 bg-[var(--background-tertiary)] rounded-lg cursor-pointer hover:bg-[var(--background-primary)] transition-colors">
									<Upload className="w-4 h-4" />
									<span className="text-sm">Change Logo</span>
									<input
										type="file"
										accept="image/*"
										onChange={(e) => handleImageUpload(e, exp._id || exp.id)}
										className="hidden"
									/>
								</label>
							</div>

							{/* Validation warnings */}
							{(!exp.companyName || !exp.role || !exp.location) && (
								<Alert variant="destructive">
									<AlertCircle className="h-4 w-4" />
									<AlertDescription>
										Please fill in all required fields (Company, Role, Location)
									</AlertDescription>
								</Alert>
							)}
						</div>
					) : (
						<div className="flex items-start gap-4">
							<img
								src={exp.companyLogo || "/placeholder.svg"}
								alt={exp.companyName || "Company"}
								className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
							/>
							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h4 className="font-semibold text-white">
											{exp.companyName || "Company Name"}
										</h4>
										<p className="text-sm text-muted-foreground">
											{exp.companyLocation || "Location"}
										</p>
									</div>
									{exp.companyStartDate && exp.companyEndDate && (
										<Badge
											variant="secondary"
											className="bg-[var(--background-tertiary)] text-white"
										>
											{exp.companyStartDate} - {exp.companyEndDate}
										</Badge>
									)}
								</div>
								<p className="text-orange-400 font-medium mt-1">
									{exp.companyRole || "Role"}
								</p>
								{exp.companyDescription && (
									<p className="text-sm text-muted-foreground mt-2 leading-relaxed">
										{exp.companyDescription}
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
