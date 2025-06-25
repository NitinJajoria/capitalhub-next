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

export default function EducationList({ education, isEditing }) {
	const { updateEducation, removeEducation } = useEducationExperience();

	const handleImageUpload = (e, eduId) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				updateEducation(eduId, "logo", reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<AnimatePresence>
			{education.map((edu) => (
				<motion.div
					key={edu.id}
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
										placeholder="School/University"
										value={edu.schoolName}
										onChange={(e) =>
											updateEducation(edu.id, "schoolName", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Course/Degree"
										value={edu.course}
										onChange={(e) =>
											updateEducation(edu.id, "course", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										placeholder="Location"
										value={edu.location}
										onChange={(e) =>
											updateEducation(edu.id, "location", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
									<Input
										type="date"
										value={convertToDateFormat(edu.passoutYear)}
										onChange={(e) =>
											updateEducation(edu.id, "passoutYear", e.target.value)
										}
										className="bg-[var(--background-tertiary)] border-white/20"
									/>
								</div>
								<Button
									size="sm"
									variant="destructive"
									onClick={() => removeEducation(edu.id)}
									className="ml-2"
								>
									<Trash2 className="w-4 h-4" />
								</Button>
							</div>

							<Textarea
								placeholder="Description"
								value={edu.description}
								onChange={(e) =>
									updateEducation(edu.id, "description", e.target.value)
								}
								className="bg-[var(--background-tertiary)] border-white/20"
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
										onChange={(e) => handleImageUpload(e, edu.id)}
										className="hidden"
									/>
								</label>
							</div>
						</div>
					) : (
						<div className="flex items-start gap-4">
							<img
								src={edu.logo || "/placeholder.svg"}
								alt={edu.schoolName}
								className="w-12 h-12 rounded-lg object-cover bg-[var(--background-tertiary)]"
							/>
							<div className="flex-1">
								<div className="flex justify-between items-start">
									<div>
										<h4 className="font-semibold">
											{edu.schoolName}
										</h4>
										<p className="text-sm">{edu.location}</p>
									</div>
									<Badge
										variant="secondary"
										className="bg-[var(--background-tertiary)]"
									>
										{new Date(edu.passoutYear).getFullYear()}
									</Badge>
								</div>
								<p className="text-orange-400 font-medium mt-1">{edu.course}</p>
								<p className="text-slate-300 text-sm mt-2">{edu.description}</p>
							</div>
						</div>
					)}
				</motion.div>
			))}
		</AnimatePresence>
	);
}
