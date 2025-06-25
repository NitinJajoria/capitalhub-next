"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Upload } from "lucide-react";
import {
	useEducationExperience,
	convertToDateFormat,
} from "@/components/Shared/Profile/EducationExperience/useEducationExperience.jsx";

export default function ExperienceList({ experiences, isEditing }) {
	const { updateExperience, removeExperience } = useEducationExperience();

	const handleImageUpload = (e, expId) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				updateExperience(expId, "logo", reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<AnimatePresence>
			{experiences.map((exp) => (
				<motion.div
					key={exp.id}
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "auto" }}
					exit={{ opacity: 0, height: 0 }}
					className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-3"
				>
					{isEditing ? (
						<div className="space-y-3">
							<div className="flex justify-between items-start">
								<div className="grid grid-cols-2 gap-3 flex-1">
									<Input
										placeholder="Company"
										value={exp.companyName}
										onChange={(e) =>
											updateExperience(exp.id, "companyName", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Role"
										value={exp.role}
										onChange={(e) =>
											updateExperience(exp.id, "role", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Location"
										value={exp.location}
										onChange={(e) =>
											updateExperience(exp.id, "location", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<div className="flex gap-2">
										<Input
											type="date"
											value={convertToDateFormat(
												exp.experienceDuration.startYear
											)}
											onChange={(e) =>
												updateExperience(exp.id, "experienceDuration", {
													startYear: e.target.value,
												})
											}
											className="bg-[var(--background-tertiary)] border-white/20"
										/>
										<Input
											type="date"
											value={convertToDateFormat(
												exp.experienceDuration.endYear
											)}
											onChange={(e) =>
												updateExperience(exp.id, "experienceDuration", {
													endYear: e.target.value,
												})
											}
											className="bg-[var(--background-tertiary)] border-white/20"
										/>
									</div>
								</div>
								<Button
									size="sm"
									variant="destructive"
									onClick={() => removeExperience(exp.id)}
									className="ml-2"
								>
									<Trash2 className="w-4 h-4" />
								</Button>
							</div>

							<Textarea
								placeholder="Description"
								value={exp.description}
								onChange={(e) =>
									updateExperience(exp.id, "description", e.target.value)
								}
								className="bg-[var(--background-tertiary)] border-white/20"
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
										onChange={(e) => handleImageUpload(e, exp.id)}
										className="hidden"
									/>
								</label>
							</div>
						</div>
					) : (
						<div className="flex items-start gap-4">
							<img
								src={exp.logo || "/placeholder.svg"}
								alt={exp.companyName}
								className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
							/>
							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h4 className="font-semibold">
											{exp.companyName}
										</h4>
										<p className="text-sm">{exp.location}</p>
									</div>
									<Badge
										variant="secondary"
										className="bg-[var(--background-tertiary)]"
									>
										{new Date(exp.experienceDuration.startYear).getFullYear()} -{" "}
										{new Date(exp.experienceDuration.endYear).getFullYear()}
									</Badge>
								</div>
								<p className="text-orange-400 font-medium mt-1">{exp.role}</p>
								<p className="text-sm mt-2">{exp.description}</p>
							</div>
						</div>
					)}
				</motion.div>
			))}
		</AnimatePresence>
	);
}
