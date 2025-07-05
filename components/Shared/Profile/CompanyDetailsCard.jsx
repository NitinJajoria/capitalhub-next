"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
	Edit,
	Save,
	X,
	MapPin,
	Calendar,
	TrendingUp,
	Globe,
	Linkedin,
	Twitter,
} from "lucide-react";

export default function CompanyDetailsCard({ company, setCompany, canEdit }) {
	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState(company);

	const handleSave = () => {
		setCompany(formData);
		setIsEditing(false);
	};

	const handleCancel = () => {
		setFormData(company);
		setIsEditing(false);
	};

	const updateSocialLink = (platform, value) => {
		setFormData((prev) => ({
			...prev,
			socialLinks: {
				...prev.socialLinks,
				[platform]: value,
			},
		}));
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
									className="bg-orange-600 hover:bg-orange-700"
								>
									<Save className="w-4 h-4" />
								</Button>
								<Button size="sm" variant="outline" onClick={handleCancel}>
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
					<img
						src={company.logo || "/placeholder.svg"}
						alt={company.name}
						className="w-16 h-16 rounded-lg object-cover"
					/>
					<div className="flex-1">
						{isEditing ? (
							<div className="space-y-3">
								<Input
									value={formData.name}
									onChange={(e) =>
										setFormData((prev) => ({ ...prev, name: e.target.value }))
									}
									className="bg-[var(--background-secondary)] border-white/20"
									placeholder="Company Name"
								/>
								<div className="grid grid-cols-2 gap-3">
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
									/>
									<Input
										value={formData.foundedYear}
										onChange={(e) =>
											setFormData((prev) => ({
												...prev,
												foundedYear: e.target.value,
											}))
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Founded Year"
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
										placeholder="Stage"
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
									/>
								</div>
							</div>
						) : (
							<>
								<h3 className="text-xl font-semibold">{company.name}</h3>
								<div className="flex flex-wrap gap-4 mt-2 text-sm">
									<div className="flex items-center gap-1">
										<MapPin className="w-4 h-4" />
										{company.location}
									</div>
									<div className="flex items-center gap-1">
										<Calendar className="w-4 h-4" />
										Founded in, {company.foundedYear}
									</div>
									<div className="flex items-center gap-1">
										<TrendingUp className="w-4 h-4" />
										Last funding in {company.lastFunding}
									</div>
								</div>
								<div className="flex flex-wrap gap-2 mt-3">
									<Badge
										variant="secondary"
										className="bg-[var(--background-secondary)]"
									>
										Stage: {company.stage}
									</Badge>
									<Badge
										variant="secondary"
										className="bg-[var(--background-secondary)]"
									>
										Sector: {company.sector}
									</Badge>
								</div>
							</>
						)}
					</div>
				</div>

				{/* Social Links */}
				<div className="flex gap-3">
					{isEditing ? (
						<div className="grid grid-cols-3 gap-3 w-full">
							<Input
								value={formData.socialLinks.website}
								onChange={(e) => updateSocialLink("website", e.target.value)}
								className="bg-[var(--background-secondary)] border-white/20"
								placeholder="Website URL"
							/>
							<Input
								value={formData.socialLinks.linkedin}
								onChange={(e) => updateSocialLink("linkedin", e.target.value)}
								className="bg-[var(--background-secondary)] border-white/20"
								placeholder="LinkedIn URL"
							/>
							<Input
								value={formData.socialLinks.twitter}
								onChange={(e) => updateSocialLink("twitter", e.target.value)}
								className="bg-[var(--background-secondary)] border-white/20"
								placeholder="Twitter URL"
							/>
						</div>
					) : (
						<>
							{company.socialLinks.website && (
								<Button size="sm" variant="outline" asChild>
									<a
										href={company.socialLinks.website}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Globe className="w-4 h-4" />
									</a>
								</Button>
							)}
							{company.socialLinks.linkedin && (
								<Button size="sm" variant="outline" asChild>
									<a
										href={company.socialLinks.linkedin}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Linkedin className="w-4 h-4" />
									</a>
								</Button>
							)}
							{company.socialLinks.twitter && (
								<Button size="sm" variant="outline" asChild>
									<a
										href={company.socialLinks.twitter}
										target="_blank"
										rel="noopener noreferrer"
									>
										<Twitter className="w-4 h-4" />
									</a>
								</Button>
							)}
						</>
					)}
				</div>

				{/* Description */}
				<div>
					{isEditing ? (
						<Textarea
							value={formData.description}
							onChange={(e) =>
								setFormData((prev) => ({
									...prev,
									description: e.target.value,
								}))
							}
							className="bg-[var(--background-secondary)] border-white/20 min-h-[100px]"
							placeholder="Company Description"
						/>
					) : (
						<p className="text-slate-300 text-sm leading-relaxed">
							{company.description}
						</p>
					)}
				</div>
			</CardContent>
		</Card>
	);
}
