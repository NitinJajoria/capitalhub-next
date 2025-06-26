"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function InterviewDetailsSection({
	formData,
	errors,
	onUpdateFormData,
}) {
	const handleChange = (field, value) => {
		onUpdateFormData("interviewDetails", {
			...formData.interviewDetails,
			[field]: value,
		});
	};

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<h2 className="text-xl font-semibold mb-6">Interview Details</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div>
					<Label htmlFor="interviewDate" className="font-semibold">
						Interview Date <span className="text-red-400">*</span>
					</Label>
					<Input
						id="interviewDate"
						type="date"
						value={formData.interviewDetails.interviewDate}
						onChange={(e) => handleChange("interviewDate", e.target.value)}
						className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
							errors["interviewDetails.interviewDate"] ? "border-red-500" : ""
						}`}
					/>
					{errors["interviewDetails.interviewDate"] && (
						<p className="text-red-400 text-sm mt-1">
							{errors["interviewDetails.interviewDate"]}
						</p>
					)}
				</div>

				<div>
					<Label htmlFor="interviewTime" className="font-semibold">
						Interview Time <span className="text-red-400">*</span>
					</Label>
					<Input
						id="interviewTime"
						type="time"
						value={formData.interviewDetails.interviewTime}
						onChange={(e) => handleChange("interviewTime", e.target.value)}
						className={`mt-1 bg-[var(--background-secondary)] border-white/20 ${
							errors["interviewDetails.interviewTime"] ? "border-red-500" : ""
						}`}
					/>
					{errors["interviewDetails.interviewTime"] && (
						<p className="text-red-400 text-sm mt-1">
							{errors["interviewDetails.interviewTime"]}
						</p>
					)}
				</div>

				<div className="md:col-span-2">
					<Label htmlFor="venue" className="text-semibold">
						Venue
					</Label>
					<Textarea
						id="venue"
						value={formData.interviewDetails.venue}
						onChange={(e) => handleChange("venue", e.target.value)}
						placeholder="Enter interview venue (e.g., Virtual, Office address, etc.)"
						className="mt-1 bg-[var(--background-secondary)] border-white/20 min-h-[80px] focus-visible:ring-1"
					/>
				</div>
			</div>
		</div>
	);
}
