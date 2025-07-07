"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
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
		isLoadingUser,
		error,
	} = useEducationExperience();

	// Loading state
	if (isLoadingUser) {
		return (
			<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
				<CardHeader>
					<h2 className="text-xl font-semibold">Education & Experience</h2>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center py-8">
						<Loader2 className="h-8 w-8 animate-spin text-orange-500" />
						<span className="ml-2 text-muted-foreground">
							Loading education and experience...
						</span>
					</div>
				</CardContent>
			</Card>
		);
	}

	// Error state
	if (error) {
		return (
			<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
				<CardHeader>
					<h2 className="text-xl font-semibold">Education & Experience</h2>
				</CardHeader>
				<CardContent>
					<Alert variant="destructive">
						<AlertCircle className="h-4 w-4" />
						<AlertDescription>
							Failed to load education and experience data. Please try
							refreshing the page.
						</AlertDescription>
					</Alert>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<div className="flex items-center justify-between">
					<h2 className="text-xl font-semibold">Education & Experience</h2>
					{isLoading && (
						<div className="flex items-center text-sm text-muted-foreground">
							<Loader2 className="h-4 w-4 animate-spin mr-2" />
							Saving...
						</div>
					)}
				</div>
			</CardHeader>
			<CardContent>
				<Tabs defaultValue="experience" className="w-full">
					<TabsList className="grid w-full grid-cols-2 bg-[var(--background-secondary)]">
						<TabsTrigger
							value="experience"
							className={`data-[state=active]:bg-${highlightColor}-600 cursor-pointer`}
						>
							Experience ({experiences.length})
						</TabsTrigger>
						<TabsTrigger
							value="education"
							className={`data-[state=active]:bg-${highlightColor}-600 cursor-pointer`}
						>
							Education ({education.length})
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
