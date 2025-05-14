"use client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Globe, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Step2MainInfo({
	formData,
	updateFormData,
	productLink,
	isEditing,
}) {
	// Handle core value proposition changes
	const handleCoreValueChange = (index, value) => {
		const updatedCVP = [...formData.coreValueProposition];
		updatedCVP[index] = value;
		updateFormData({ coreValueProposition: updatedCVP });
	};

	const addCoreValue = () => {
		updateFormData({
			coreValueProposition: [...formData.coreValueProposition, ""],
		});
	};

	const removeCoreValue = (index) => {
		const updatedCVP = [...formData.coreValueProposition];
		updatedCVP.splice(index, 1);
		updateFormData({ coreValueProposition: updatedCVP });
	};

	// Handle tag changes
	const handleTagChange = (index, value) => {
		const updatedTags = [...formData.tags];
		updatedTags[index] = value;
		updateFormData({ tags: updatedTags });
	};

	const addTag = () => {
		updateFormData({
			tags: [...formData.tags, ""],
		});
	};

	const removeTag = (index) => {
		const updatedTags = [...formData.tags];
		updatedTags.splice(index, 1);
		updateFormData({ tags: updatedTags });
	};

	// Handle social links change
	const handleSocialLinkChange = (e) => {
		const { name, value } = e.target;
		updateFormData({
			socialLinks: {
				...formData.socialLinks,
				[name]: value,
			},
		});
	};

	const industryOptions = [
		"AI/ML",
		"Agritech",
		"Consumer",
		"Digital Entertainment",
		"Edtech",
		"Fintech",
		"HealthTech",
		"Media",
		"Mobility",
		"SaaS",
		"IOT",
	];

	return (
		<div className="space-y-6">
			<h3 className="text-xl font-bold">Main Information</h3>

			<div className="space-y-4">
				<div className="space-y-2">
					<Label htmlFor="tagline">Tagline</Label>
					<Input
						id="tagline"
						value={formData.tagline}
						onChange={(e) => updateFormData({ tagline: e.target.value })}
						placeholder="A short, catchy tagline for your product"
						className="bg-gray-800 border-gray-700"
					/>
				</div>

				{isEditing && (
					<div className="space-y-2">
						<Label htmlFor="industry">Industry</Label>
						<Select
							value={formData.industry}
							onValueChange={(value) => updateFormData({ industry: value })}
						>
							<SelectTrigger
								id="industry"
								className="bg-gray-800 border-gray-700"
							>
								<SelectValue placeholder="Select an industry" />
							</SelectTrigger>
							<SelectContent>
								{industryOptions.map((industry) => (
									<SelectItem key={industry} value={industry}>
										{industry}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				)}

				<div className="space-y-2">
					<Label htmlFor="aboutCompany">About the Company</Label>
					<Textarea
						id="aboutCompany"
						value={formData.aboutCompany}
						onChange={(e) => updateFormData({ aboutCompany: e.target.value })}
						placeholder="Tell us about your company"
						className="bg-gray-800 border-gray-700 min-h-[120px]"
					/>
				</div>

				<div className="space-y-2">
					<Label>Core Value Proposition</Label>
					<div className="space-y-3">
						{formData.coreValueProposition.map((value, index) => (
							<div key={`cvp-${index}`} className="flex gap-2">
								<Input
									value={value}
									onChange={(e) => handleCoreValueChange(index, e.target.value)}
									placeholder="Enter value proposition (1-2 lines)"
									className="bg-gray-800 border-gray-700 flex-1"
								/>
								<Button
									type="button"
									variant="ghost"
									size="icon"
									onClick={() => removeCoreValue(index)}
									disabled={formData.coreValueProposition.length === 1}
									className="h-10 w-10 rounded-full hover:bg-gray-700"
								>
									<X className="h-4 w-4" />
									<span className="sr-only">Remove</span>
								</Button>
							</div>
						))}
						<Button
							type="button"
							variant="outline"
							size="sm"
							onClick={addCoreValue}
							className="mt-2"
						>
							<Plus className="h-4 w-4 mr-2" />
							Add Value Proposition
						</Button>
					</div>
				</div>

				<div className="space-y-2">
					<Label>Social Links</Label>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div className="flex items-center gap-2">
							<div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700">
								<Globe className="h-5 w-5" />
							</div>
							<Input
								disabled
								value={productLink}
								placeholder={`${
									isEditing
										? "Website URL set by User"
										: "Website URL (from Step 1)"
								}`}
								className="bg-gray-800 border-gray-700 flex-1"
							/>
						</div>
						<div className="flex items-center gap-2">
							<div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700">
								<Twitter className="h-5 w-5" />
							</div>
							<Input
								name="twitter"
								value={formData.socialLinks.twitter}
								onChange={handleSocialLinkChange}
								placeholder="Twitter URL"
								className="bg-gray-800 border-gray-700 flex-1"
							/>
						</div>
						<div className="flex items-center gap-2">
							<div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700">
								<Instagram className="h-5 w-5" />
							</div>
							<Input
								name="instagram"
								value={formData.socialLinks.instagram}
								onChange={handleSocialLinkChange}
								placeholder="Instagram URL"
								className="bg-gray-800 border-gray-700 flex-1"
							/>
						</div>
						<div className="flex items-center gap-2">
							<div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-700">
								<Linkedin className="h-5 w-5" />
							</div>
							<Input
								name="linkedin"
								value={formData.socialLinks.linkedin}
								onChange={handleSocialLinkChange}
								placeholder="LinkedIn URL"
								className="bg-gray-800 border-gray-700 flex-1"
							/>
						</div>
					</div>
				</div>

				<div className="space-y-2">
					<Label>Tags</Label>
					<div className="flex flex-wrap gap-2 mb-2">
						{formData.tags
							.filter((tag) => tag.trim())
							.map((tag, index) => (
								<Badge
									key={`tag-badge-${index}`}
									variant="outline"
									className="bg-gray-700 hover:bg-gray-600"
								>
									{tag}
									<button
										type="button"
										onClick={() => removeTag(index)}
										className="ml-1 hover:text-red-400"
									>
										<X className="h-3 w-3" />
										<span className="sr-only">Remove</span>
									</button>
								</Badge>
							))}
					</div>
					<div className="flex gap-2">
						<Input
							value={formData.tags[formData.tags.length - 1]}
							onChange={(e) =>
								handleTagChange(formData.tags.length - 1, e.target.value)
							}
							placeholder="Enter tag"
							className="bg-gray-800 border-gray-700 flex-1"
							onKeyDown={(e) => {
								if (e.key === "Enter" && e.target.value.trim()) {
									e.preventDefault();
									addTag();
								}
							}}
						/>
						<Button
							type="button"
							variant="outline"
							size="icon"
							onClick={addTag}
							className="h-10 w-10"
						>
							<Plus className="h-4 w-4" />
							<span className="sr-only">Add Tag</span>
						</Button>
					</div>
				</div>

				{!isEditing && (
					<div className="space-y-2">
						<Label htmlFor="firstComment">First Comment</Label>
						<Textarea
							id="firstComment"
							value={formData.firstComment}
							onChange={(e) => updateFormData({ firstComment: e.target.value })}
							placeholder="If you were to comment about your product, what would you say? Share your thoughts to kickstart the discussion."
							className="bg-gray-800 border-gray-700 min-h-[100px]"
						/>
					</div>
				)}
			</div>
		</div>
	);
}
