"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ExperienceSection from "@/components/Shared/Profile/EducationExperience/ExperienceSection.jsx";
import EducationSection from "@/components/Shared/Profile/EducationExperience/EducationSection.jsx";
import { useEducationExperience } from "@/components/Shared/Profile/EducationExperience/useEducationExperience.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function EducationExperienceCard() {
	const { highlightColor } = useCurrentSection();
	const {
		experiences,
		education,
		isEditingExp,
		isEditingEdu,
		showNewExpForm,
		showNewEduForm,
		setIsEditingExp,
		setIsEditingEdu,
		setShowNewExpForm,
		setShowNewEduForm,
		handleSaveExisting,
		isLoading,
	} = useEducationExperience();

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<h2 className="text-xl font-semibold">Education & Experience</h2>
			</CardHeader>
			<CardContent>
				<Tabs defaultValue="experience" className="w-full">
					<TabsList className="grid w-full grid-cols-2 bg-[var(--background-secondary)]">
						<TabsTrigger
							value="experience"
							className={`data-[state=active]:bg-${highlightColor}-600`}
						>
							Experience
						</TabsTrigger>
						<TabsTrigger
							value="education"
							className={`data-[state=active]:bg-${highlightColor}-600`}
						>
							Education
						</TabsTrigger>
					</TabsList>

					<TabsContent value="experience" className="space-y-4 mt-4">
						<ExperienceSection
							experiences={experiences}
							isEditing={isEditingExp}
							showNewForm={showNewExpForm}
							setIsEditing={setIsEditingExp}
							setShowNewForm={setShowNewExpForm}
							onSaveExisting={handleSaveExisting}
							isLoading={isLoading}
						/>
					</TabsContent>

					<TabsContent value="education" className="space-y-4 mt-4">
						<EducationSection
							education={education}
							isEditing={isEditingEdu}
							showNewForm={showNewEduForm}
							setIsEditing={setIsEditingEdu}
							setShowNewForm={setShowNewEduForm}
							onSaveExisting={handleSaveExisting}
							isLoading={isLoading}
						/>
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
	);
}
