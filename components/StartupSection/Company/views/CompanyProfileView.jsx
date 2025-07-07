"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Trash2,
	MapPin,
	Calendar,
	Briefcase,
	Building,
	Layers,
	Target,
} from "lucide-react";
import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
	DialogTrigger,
} from "@/components/ui/dialog";

export default function CompanyProfileView({ companyData }) {
	const [showDeleteDialog, setShowDeleteDialog] = useState(false);

	const handleDelete = () => {
		// In a real app, this would be an API call
		console.log("Deleting company:", companyData._id);
		setShowDeleteDialog(false);
	};

	// Format currency values
	const formatCurrency = (value) => {
		if (!value) return "NA";

		const num = Number.parseFloat(value);
		if (isNaN(num)) return value;

		if (num >= 1000000000) {
			return `₹${(num / 1000000000).toFixed(1)}B`;
		} else if (num >= 1000000) {
			return `₹${(num / 1000000).toFixed(1)}M`;
		} else if (num >= 1000) {
			return `₹${(num / 1000).toFixed(1)}K`;
		} else {
			return `₹${num}`;
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
			className="space-y-6"
		>
			<Card className="p-6 bg-[var(--background-primary)] border-none">
				<div className="flex flex-col md:flex-row gap-6 justify-between">
					<div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
						<div className="w-20 h-20 rounded-full overflow-hidden bg-muted flex items-center justify-center">
							{companyData.logo ? (
								<img
									src={companyData.logo || "/placeholder.svg"}
									alt={companyData.name}
									className="w-full h-full object-cover"
								/>
							) : (
								<Building className="h-10 w-10 text-muted-foreground" />
							)}
						</div>

						<div>
							<h2 className="text-2xl font-bold">{companyData.name}</h2>
							<p className="text-muted-foreground">{companyData.tagline}</p>

							<div className="flex flex-wrap gap-2 mt-2">
								{companyData.location && (
									<div className="flex items-center text-sm text-muted-foreground">
										<MapPin className="h-4 w-4 mr-1" />
										{companyData.location}
									</div>
								)}

								{companyData.startedAtDate && (
									<div className="flex items-center text-sm text-muted-foreground">
										<Calendar className="h-4 w-4 mr-1" />
										Founded in{" "}
										{new Date(companyData.startedAtDate).getFullYear()}
									</div>
								)}

								{companyData.industryType && (
									<div className="flex items-center text-sm text-muted-foreground">
										<Briefcase className="h-4 w-4 mr-1" />
										{companyData.industryType}
									</div>
								)}
							</div>

							<div className="flex flex-wrap gap-2 mt-2">
								{companyData.stage && (
									<Badge
										variant="outline"
										className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 border-orange-500/50"
									>
										{companyData.stage}
									</Badge>
								)}

								{companyData.sector && (
									<Badge
										variant="outline"
										className="border-none bg-[var(--background-secondary)]"
									>
										{companyData.sector}
									</Badge>
								)}
							</div>
						</div>
					</div>

					<div className="flex items-start">
						<Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
							<DialogTrigger asChild>
								<Button
									variant="outline"
									size="icon"
									className="text-red-500 hover:text-red-700 hover:scale-110 duration-300 transition ease-in cursor-pointer border-none"
								>
									<Trash2 className="h-4 w-4" />
								</Button>
							</DialogTrigger>
							<DialogContent>
								<DialogHeader>
									<DialogTitle>Delete Company</DialogTitle>
								</DialogHeader>
								<p>
									Are you sure you want to delete this company? This action
									cannot be undone.
								</p>
								<DialogFooter>
									<Button
										variant="outline"
										onClick={() => setShowDeleteDialog(false)}
									>
										Cancel
									</Button>
									<Button variant="destructive" onClick={handleDelete}>
										Delete
									</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</div>

				<div className="mt-6 space-y-4">
					<div>
						<h3 className="text-lg font-medium">About the Company</h3>
						<p className="mt-2">{companyData.description}</p>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
						{companyData.vision && (
							<div>
								<h4 className="font-medium">Vision</h4>
								<p className="text-sm mt-1">{companyData.vision}</p>
							</div>
						)}

						{companyData.mission && (
							<div>
								<h4 className="font-medium">Mission</h4>
								<p className="text-sm mt-1">{companyData.mission}</p>
							</div>
						)}
					</div>

					{companyData.noOfEmployees && (
						<div>
							<h4 className="font-medium">Number of Employees</h4>
							<p className="text-sm mt-1">{companyData.noOfEmployees}</p>
						</div>
					)}
				</div>
			</Card>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<Card className="p-6 bg-[var(--background-primary)] border-none">
					<h3 className="text-lg font-medium mb-4">Market Size</h3>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
						<div className="bg-muted/50 p-4 rounded-lg">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-sm text-muted-foreground">TAM</p>
									<p className="text-xl font-bold">{companyData.TAM || "NA"}</p>
								</div>
								<div className="bg-amber-500/20 p-2 rounded-full">
									<Target className="h-5 w-5 text-amber-500" />
								</div>
							</div>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-sm text-muted-foreground">SAM</p>
									<p className="text-xl font-bold">{companyData.SAM || "NA"}</p>
								</div>
								<div className="bg-blue-500/20 p-2 rounded-full">
									<Layers className="h-5 w-5 text-blue-500" />
								</div>
							</div>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<div className="flex justify-between items-start">
								<div>
									<p className="text-sm text-muted-foreground">SOM</p>
									<p className="text-xl font-bold">{companyData.SOM || "NA"}</p>
								</div>
								<div className="bg-green-500/20 p-2 rounded-full">
									<Target className="h-5 w-5 text-green-500" />
								</div>
							</div>
						</div>
					</div>

					<h3 className="text-lg font-medium mt-6 mb-4">Current Funding</h3>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">Fund Ask</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.fund_ask)}
							</p>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">Valuation</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.valuation)}
							</p>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">Funds Raised</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.raised_funds)}
							</p>
						</div>
					</div>
				</Card>

				<Card className="p-6 bg-[var(--background-primary)] border-none">
					<h3 className="text-lg font-medium mb-4">Previous Funding</h3>
					<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">Valuation</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.last_round_investment)}
							</p>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">Total Investment</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.total_investment)}
							</p>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">No. of Investors</p>
							<p className="text-xl font-bold">
								{companyData.colorCard?.no_of_investers || "NA"}
							</p>
						</div>
					</div>

					<h3 className="text-lg font-medium mt-6 mb-4">Revenue Statistics</h3>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">
								Last Year Revenue (FY 23)
							</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.last_year_revenue)}
							</p>
						</div>

						<div className="bg-muted/50 p-4 rounded-lg">
							<p className="text-sm text-muted-foreground">Target (FY 24)</p>
							<p className="text-xl font-bold">
								{formatCurrency(companyData.colorCard?.target)}
							</p>
						</div>
					</div>
				</Card>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<Card className="p-6 bg-[var(--background-primary)] border-none">
					<h3 className="text-lg font-medium mb-4">Public Links</h3>
					<div className="flex flex-wrap gap-4">
						{companyData.socialLinks?.map((link) => (
							<a
								key={link.name}
								href={link.link}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center text-sm hover:underline"
							>
								{/* <span className="mr-2">🌐</span>  */}
								<img
									src={link.logo}
									alt={link.name}
									className="mr-2 w-6 h-6 object-cover"
								/>
								{link.name}
							</a>
						))}

						{/* {companyData.socialLinks?.linkedin && (
							<a
								href={companyData.socialLinks.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center text-sm hover:underline"
							>
								<span className="mr-2">🔗</span> LinkedIn
							</a>
						)}

						{companyData.socialLinks?.twitter && (
							<a
								href={companyData.socialLinks.twitter}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center text-sm hover:underline"
							>
								<span className="mr-2">🐦</span> Twitter
							</a>
						)}

						{companyData.socialLinks?.facebook && (
							<a
								href={companyData.socialLinks.facebook}
								target="_blank"
								rel="noopener noreferrer"
								className="flex items-center text-sm hover:underline"
							>
								<span className="mr-2">📘</span> Facebook
							</a>
						)} */}
					</div>
				</Card>

				<Card className="p-6 bg-[var(--background-primary)] border-none">
					<h3 className="text-lg font-medium mb-4">Key Focus</h3>
					<div className="flex flex-wrap gap-2">
						{companyData.keyFocus?.map((tag, index) => (
							<Badge
								key={index}
								variant="secondary"
								className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20"
							>
								{tag.trim()}
							</Badge>
						))}
					</div>
				</Card>
			</div>

			<Card className="p-6 bg-[var(--background-primary)] border-none">
				<h3 className="text-lg font-medium mb-4">Core Team</h3>
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
					{companyData.team?.map((member, index) => (
						<div
							key={index}
							className="bg-[var(--background-secondary)] p-4 rounded-lg flex items-center space-x-3"
						>
							<div className="w-12 h-12 rounded-full overflow-hidden bg-background flex items-center justify-center">
								{member.image ? (
									<img
										src={member.image || "/placeholder.svg"}
										alt={member.name}
										className="w-full h-full object-cover"
									/>
								) : (
									<Building className="h-6 w-6 text-muted-foreground" />
								)}
							</div>
							<div>
								<p className="font-medium">{member.name}</p>
								<p className="text-sm text-muted-foreground">{member.role}</p>
							</div>
						</div>
					))}
				</div>
			</Card>
		</motion.div>
	);
}
