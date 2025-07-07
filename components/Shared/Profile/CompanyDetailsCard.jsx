"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
	Edit,
	Save,
	X,
	Calendar,
	TrendingUp,
	Loader2,
	Building,
	MapPin,
	DollarSign,
	Globe,
	Plus,
	Trash2,
} from "lucide-react";
import { useUpdateFounderMutation } from "@/redux/api/userApi.js";
import { toast } from "react-hot-toast";

export default function CompanyDetailsCard({ canEdit, companyData }) {
	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState({
		companyName: companyData?.companyName || "",
		description: companyData?.description || "",
		industry: companyData?.industry || "",
		sector: companyData?.sector || "",
		location: companyData?.location || "",
		stage: companyData?.stage || "",
		lastFunding: companyData?.lastFunding || "",
		startedAtDate: companyData?.startedAtDate || "",
		age: companyData?.age || "",
		logo: companyData?.logo || "",
		socialLinks: companyData?.socialLinks || [],
	});

	// RTK Query mutation
	const [updateFounder, { isLoading: isUpdating }] = useUpdateFounderMutation();

	const handleSave = async () => {
		try {
			const response = await updateFounder({
				companyName: formData.companyName,
				description: formData.description,
				industry: formData.industry,
				sector: formData.sector,
				location: formData.location,
				stage: formData.stage,
				lastFunding: formData.lastFunding,
				startedAtDate: formData.startedAtDate,
				age: formData.age,
				logo: formData.logo,
				socialLinks: formData.socialLinks,
			}).unwrap();

			setIsEditing(false);
			toast.success("Company details updated successfully!");
		} catch (error) {
			console.error("Error updating company details:", error);
			toast.error(error?.data?.message || "Failed to update company details");
		}
	};

	const handleCancel = () => {
		setFormData({
			companyName: companyData?.companyName || "",
			description: companyData?.description || "",
			industry: companyData?.industry || "",
			sector: companyData?.sector || "",
			location: companyData?.location || "",
			stage: companyData?.stage || "",
			lastFunding: companyData?.lastFunding || "",
			startedAtDate: companyData?.startedAtDate || "",
			age: companyData?.age || "",
			logo: companyData?.logo || "",
			socialLinks: companyData?.socialLinks || [],
		});
		setIsEditing(false);
	};

	const handleSocialLinkChange = (index, field, value) => {
		const updatedLinks = [...formData.socialLinks];
		updatedLinks[index] = { ...updatedLinks[index], [field]: value };
		setFormData((prev) => ({ ...prev, socialLinks: updatedLinks }));
	};

	const addSocialLink = () => {
		setFormData((prev) => ({
			...prev,
			socialLinks: [...prev.socialLinks, { name: "", logo: "", link: "" }],
		}));
	};

	const removeSocialLink = (index) => {
		const updatedLinks = formData.socialLinks.filter((_, i) => i !== index);
		setFormData((prev) => ({ ...prev, socialLinks: updatedLinks }));
	};

	const formatDate = (dateString) => {
		if (!dateString) return "Not specified";
		return new Date(dateString).toLocaleDateString();
	};

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader className="flex flex-row items-center justify-between">
				<h2 className="text-xl font-semibold">Company Details</h2>
				{canEdit && (
					<div className="flex gap-2">
						{isEditing ? (
							<>
								<Button
									size="sm"
									onClick={handleSave}
									disabled={isUpdating}
									className="bg-orange-600 hover:bg-orange-700"
								>
									{isUpdating ? (
										<Loader2 className="w-4 h-4 animate-spin" />
									) : (
										<Save className="w-4 h-4" />
									)}
								</Button>
								<Button
									size="sm"
									variant="outline"
									onClick={handleCancel}
									disabled={isUpdating}
								>
									<X className="w-4 h-4" />
								</Button>
							</>
						) : (
							<Button
								size="sm"
								variant="outline"
								onClick={() => setIsEditing(true)}
							>
								<Edit className="w-4 h-4" />
							</Button>
						)}
					</div>
				)}
				{!canEdit && (
					<Badge
						variant="secondary"
						className="bg-[var(--background-secondary)]"
					>
						View Only
					</Badge>
				)}
			</CardHeader>
			<CardContent className="space-y-4">
				<div className="flex flex-col lg:flex-row items-start gap-4">
					<div className="w-16 h-16 rounded-lg bg-[var(--background-secondary)] flex items-center justify-center overflow-hidden">
						{companyData?.logo ? (
							<img
								src={companyData.logo}
								alt="Company logo"
								className="w-full h-full object-cover"
							/>
						) : (
							<Building className="w-8 h-8 text-gray-400" />
						)}
					</div>
					<div className="flex-1">
						{isEditing ? (
							<div className="space-y-4">
								{/* Basic Company Info */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
									<Input
										value={formData.companyName}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												companyName: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Company Name"
										disabled={isUpdating}
									/>
									<Input
										value={formData.logo}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												logo: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Logo URL"
										disabled={isUpdating}
									/>
								</div>

								{/* Description */}
								<Textarea
									value={formData.description}
									onChange={(e) =>
										setFormData((prev) => ({
											...prev,
											description: e.target.value,
										}))
									}
									className="bg-[var(--background-secondary)] border-white/20"
									placeholder="Company Description"
									rows={3}
									disabled={isUpdating}
								/>

								{/* Industry and Sector */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
									<Input
										value={formData.industry}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												industry: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Industry"
										disabled={isUpdating}
									/>
									<Input
										value={formData.sector}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												sector: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Sector"
										disabled={isUpdating}
									/>
								</div>

								{/* Location and Stage */}
								<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
									<Input
										value={formData.location}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												location: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Location"
										disabled={isUpdating}
									/>
									<Input
										value={formData.stage}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												stage: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Company Stage"
										disabled={isUpdating}
									/>
								</div>

								{/* Funding and Dates */}
								<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
									<Input
										value={formData.lastFunding}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												lastFunding: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Last Funding"
										disabled={isUpdating}
									/>
									<Input
										type="date"
										value={formData.startedAtDate}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												startedAtDate: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										disabled={isUpdating}
									/>
									<Input
										value={formData.age}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												age: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Company Age"
										disabled={isUpdating}
									/>
								</div>

								{/* Social Links */}
								<div className="space-y-3">
									<div className="flex items-center justify-between">
										<label className="text-sm font-medium">Social Links</label>
										<Button
											type="button"
											size="sm"
											variant="outline"
											onClick={addSocialLink}
											disabled={isUpdating}
										>
											<Plus className="w-4 h-4 mr-1" />
											Add Link
										</Button>
									</div>
									{formData.socialLinks.map((link, index) => (
										<div
											key={index}
											className="grid grid-cols-1 md:grid-cols-4 gap-2"
										>
											<Input
												value={link.name}
												onChange={(e) =>
													handleSocialLinkChange(index, "name", e.target.value)
												}
												className="bg-[var(--background-secondary)] border-white/20"
												placeholder="Platform Name"
												disabled={isUpdating}
											/>
											<Input
												value={link.logo}
												onChange={(e) =>
													handleSocialLinkChange(index, "logo", e.target.value)
												}
												className="bg-[var(--background-secondary)] border-white/20"
												placeholder="Logo URL"
												disabled={isUpdating}
											/>
											<Input
												value={link.link}
												onChange={(e) =>
													handleSocialLinkChange(index, "link", e.target.value)
												}
												className="bg-[var(--background-secondary)] border-white/20"
												placeholder="Link URL"
												disabled={isUpdating}
											/>
											<Button
												type="button"
												size="sm"
												variant="outline"
												onClick={() => removeSocialLink(index)}
												disabled={isUpdating}
											>
												<Trash2 className="w-4 h-4" />
											</Button>
										</div>
									))}
								</div>
							</div>
						) : (
							<>
								<h3 className="text-xl font-semibold">
									{companyData?.companyName || "No company specified"}
								</h3>

								{companyData?.description && (
									<p className="text-gray-400 mt-2">
										{companyData.description}
									</p>
								)}

								<div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400">
									{companyData?.industry && (
										<div className="flex items-center gap-1">
											<TrendingUp className="w-4 h-4" />
											{companyData.industry}
										</div>
									)}
									{companyData?.location && (
										<div className="flex items-center gap-1">
											<MapPin className="w-4 h-4" />
											{companyData.location}
										</div>
									)}
									{companyData?.startedAtDate && (
										<div className="flex items-center gap-1">
											<Calendar className="w-4 h-4" />
											Started: {formatDate(companyData.startedAtDate)}
										</div>
									)}
									{companyData?.lastFunding && (
										<div className="flex items-center gap-1">
											<DollarSign className="w-4 h-4" />
											Last Funding: {companyData.lastFunding}
										</div>
									)}
								</div>

								<div className="flex flex-wrap gap-2 mt-3">
									{companyData?.sector && (
										<Badge
											variant="secondary"
											className="bg-[var(--background-secondary)]"
										>
											{companyData.sector}
										</Badge>
									)}
									{companyData?.stage && (
										<Badge
											variant="secondary"
											className="bg-[var(--background-secondary)]"
										>
											Stage: {companyData.stage}
										</Badge>
									)}
									{companyData?.age && (
										<Badge
											variant="secondary"
											className="bg-[var(--background-secondary)]"
										>
											{companyData.age} years old
										</Badge>
									)}
								</div>

								{companyData?.socialLinks &&
									companyData.socialLinks.length > 0 && (
										<div className="mt-4">
											<h4 className="text-sm font-medium mb-2">Social Links</h4>
											<div className="flex flex-wrap gap-2">
												{companyData.socialLinks.map((social, index) => (
													<a
														key={index}
														href={social.link}
														target="_blank"
														rel="noopener noreferrer"
														className="flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--background-secondary)] hover:bg-[var(--background-secondary)]/80 transition-colors"
													>
														{social.logo && (
															<img
																src={social.logo}
																alt={social.name}
																className="w-4 h-4"
															/>
														)}
														{/* <Globe className="w-4 h-4" /> */}
														<span className="text-sm">{social.name}</span>
													</a>
												))}
											</div>
										</div>
									)}
							</>
						)}
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
