"use client";

import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function JobDescriptionSection({
	formData,
	errors,
	onUpdateFormData,
}) {
	const handleDescriptionChange = (index, value) => {
		const newDescriptions = [...formData.jobDescription];
		newDescriptions[index] = value;
		onUpdateFormData("jobDescription", newDescriptions);
	};

	const addDescription = () => {
		onUpdateFormData("jobDescription", [...formData.jobDescription, ""]);
	};

	const removeDescription = (index) => {
		if (formData.jobDescription.length > 1) {
			const newDescriptions = formData.jobDescription.filter(
				(_, i) => i !== index
			);
			onUpdateFormData("jobDescription", newDescriptions);
		}
	};

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<h2 className="text-xl font-semibold mb-6">Job Description</h2>

			<div className="space-y-4">
				{formData.jobDescription.map((description, index) => (
					<div key={index} className="space-y-2">
						<div className="flex items-center justify-between">
							<Label className="text-semibold">
								Job Description Point {index + 1}
							</Label>
							{formData.jobDescription.length > 1 && (
								<Button
									type="button"
									size="sm"
									variant="ghost"
									onClick={() => removeDescription(index)}
									className="text-red-400 hover:text-red-300 hover:bg-red-400/10 cursor-pointer"
								>
									<X className="w-4 h-4" />
								</Button>
							)}
						</div>
						<Textarea
							value={description}
							onChange={(e) => handleDescriptionChange(index, e.target.value)}
							placeholder={`Enter job description point ${index + 1}`}
							className={`bg-[var(--background-secondary)] border-white/20 min-h-[100px] focus-visible:ring-1 ${
								errors.jobDescription ? "border-red-500" : ""
							}`}
						/>
					</div>
				))}

				<Button
					type="button"
					variant="outline"
					onClick={addDescription}
					className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] border-white/20 cursor-pointer"
				>
					<Plus className="w-4 h-4 mr-2" />
					Add Description Point
				</Button>

				{errors.jobDescription && (
					<p className="text-red-400 text-sm">{errors.jobDescription}</p>
				)}
			</div>
		</div>
	);
}
