"use client";

import { X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const skillOptions = [
	"JavaScript",
	"React",
	"Node.js",
	"Python",
	"Java",
	"TypeScript",
	"MongoDB",
	"SQL",
	"AWS",
	"Docker",
	"Kubernetes",
	"Redux",
	"Next.js",
	"Express.js",
	"GraphQL",
	"Vue.js",
	"Angular",
	"PHP",
	"Laravel",
	"Django",
];

export default function SkillsSection({ formData, errors, onUpdateFormData }) {
	const handleSkillAdd = (skillName) => {
		if (
			skillName &&
			!formData.skills.find((skill) => skill.skill === skillName)
		) {
			const newSkills = [
				...formData.skills,
				{ skill: skillName, isPreferred: false },
			];
			onUpdateFormData("skills", newSkills);
		}
	};

	const handleSkillRemove = (skillName) => {
		const newSkills = formData.skills.filter(
			(skill) => skill.skill !== skillName
		);
		onUpdateFormData("skills", newSkills);
	};

	const togglePreferred = (skillName) => {
		const newSkills = formData.skills.map((skill) =>
			skill.skill === skillName
				? { ...skill, isPreferred: !skill.isPreferred }
				: skill
		);
		onUpdateFormData("skills", newSkills);
	};

	const availableSkills = skillOptions.filter(
		(skill) => !formData.skills.find((s) => s.skill === skill)
	);

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<h2 className="text-xl font-semibold mb-6">Skills</h2>

			<div className="space-y-4">
				<div>
					<Label className="font-semibold">Add Skills</Label>
					<Select onValueChange={handleSkillAdd}>
						<SelectTrigger
							className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
								errors.skills ? "border-red-500" : ""
							}`}
						>
							{/* <SelectValue placeholder="Select a skill to add" /> */}
							<span>Select a skill to add</span>
						</SelectTrigger>
						<SelectContent className="	bg-[var(--background-secondary)] border-white/20">
							{availableSkills.map((skill) => (
								<SelectItem
									key={skill}
									value={skill}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{skill}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
					{errors.skills && (
						<p className="text-red-400 text-sm mt-1">{errors.skills}</p>
					)}
				</div>

				{formData.skills.length > 0 && (
					<div>
						<Label className="font-semibold">Selected Skills</Label>
						<div className="flex flex-wrap gap-2 mt-2">
							{formData.skills.map((skillObj) => (
								<Badge
									key={skillObj.skill}
									variant="secondary"
									className={`flex items-center gap-2 px-3 py-1 ${
										skillObj.isPreferred
											? "bg-orange-600/20 text-orange-400 border border-orange-600/30"
											: "bg-[var(--background-secondary)]"
									}`}
								>
									<span>{skillObj.skill}</span>
									<div className="flex items-center gap-1 ml-1">
										<Button
											type="button"
											size="sm"
											variant="ghost"
											onClick={() => togglePreferred(skillObj.skill)}
											className={`h-5 w-5 p-0 cursor-pointer ${
												skillObj.isPreferred
													? "text-orange-400 hover:text-orange-300"
													: ""
											}`}
										>
											<Star className="w-3 h-3" />
										</Button>
										<Button
											type="button"
											size="sm"
											variant="ghost"
											onClick={() => handleSkillRemove(skillObj.skill)}
											className="h-5 w-5 p-0 text-red-400 hover:text-red-300 cursor-pointer"
										>
											<X className="w-3 h-3" />
										</Button>
									</div>
								</Badge>
							))}
						</div>
						<p className="text-xs mt-2">
							Click the star icon to mark skills as preferred. Preferred skills
							will be highlighted to candidates.
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
