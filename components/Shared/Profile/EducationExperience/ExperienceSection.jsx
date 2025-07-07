"use client";

import { Building, Plus, Edit, X, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import NewExperienceForm from "@/components/Shared/Profile/EducationExperience/NewExperienceForm.jsx";
import ExperienceList from "@/components/Shared/Profile/EducationExperience/ExperienceList.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function ExperienceSection({
	experiences,
	isEditing,
	showNewForm,
	setIsEditing,
	setShowNewForm,
	onSaveExisting,
	isLoading,
}) {
	const { highlightColor } = useCurrentSection();

	return (
		<div className="space-y-4">
			<div className="flex justify-between items-center">
				<h3 className="text-lg font-medium flex items-center gap-2">
					<Building className="w-5 h-5" />
					Experience
				</h3>
				<div className="flex gap-2">
					<Button
						size="sm"
						onClick={() => setShowNewForm(!showNewForm)}
						variant="outline"
						className="hover:bg-[var(--background-secondary)] cursor-pointer"
						disabled={isLoading}
					>
						<Plus className="w-4 h-4" />
					</Button>
					<Button
						size="sm"
						variant="outline"
						onClick={() => setIsEditing(!isEditing)}
						className="hover:bg-[var(--background-secondary)] cursor-pointer"
						disabled={isLoading}
					>
						{isEditing ? (
							<X className="w-4 h-4" />
						) : (
							<Edit className="w-4 h-4" />
						)}
					</Button>
				</div>
			</div>

			<AnimatePresence>
				{showNewForm && (
					<motion.div
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: "auto" }}
						exit={{ opacity: 0, height: 0 }}
						transition={{ duration: 0.3 }}
					>
						<NewExperienceForm onClose={() => setShowNewForm(false)} />
					</motion.div>
				)}
			</AnimatePresence>

			<ExperienceList experiences={experiences} isEditing={isEditing} />

			{isEditing && experiences.length > 0 && (
				<Button
					onClick={onSaveExisting}
					disabled={isLoading}
					className={`w-full bg-${highlightColor}-600 hover:bg-${highlightColor}-700 cursor-pointer`}
				>
					{isLoading ? (
						<>
							<div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
							Saving Changes...
						</>
					) : (
						<>
							<Save className="w-4 h-4 mr-2" />
							Save All Changes
						</>
					)}
				</Button>
			)}
		</div>
	);
}
