// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Save, X } from "lucide-react";
// import LogoUploader from "@/components/StartupSection/Company/forms/components/LogoUploader.jsx";
// import SocialLinksForm from "@/components/StartupSection/Company/forms/SocialLinksForm.jsx";
// import TeamMembersForm from "@/components/StartupSection/Company/forms/TeamMembersForm.jsx";
// import MarketMetricsForm from "@/components/StartupSection/Company/forms/MarketMetricsForm.jsx";
// import FundingMetricsForm from "@/components/StartupSection/Company/forms/FundingMetricsForm.jsx";

// export default function CompanyProfileForm({ initialData, onSave, onCancel }) {
// 	const [activeTab, setActiveTab] = useState("social");
// 	const [formData, setFormData] = useState(
// 		initialData || {
// 			company: "",
// 			tagline: "",
// 			logo: "",
// 			location: "",
// 			startedAtDate: "",
// 			industryType: "",
// 			stage: "",
// 			sector: "",
// 			description: "",
// 			vision: "",
// 			mission: "",
// 			noOfEmployees: "",
// 			keyFocus: "",
// 			socialLinks: {
// 				website: "",
// 				linkedin: "",
// 				twitter: "",
// 				facebook: "",
// 			},
// 			team: [],
// 			TAM: "",
// 			SAM: "",
// 			SOM: "",
// 			colorCard: {
// 				total_investment: "",
// 				no_of_investers: "",
// 				last_round_investment: "",
// 				fund_ask: "",
// 				valuation: "",
// 				raised_funds: "",
// 				last_year_revenue: "",
// 				target: "",
// 			},
// 		}
// 	);

// 	const handleChange = (e) => {
// 		const { name, value } = e.target;
// 		setFormData((prev) => ({
// 			...prev,
// 			[name]: value,
// 		}));
// 	};

// 	const handleSocialLinksChange = (socialLinks) => {
// 		setFormData((prev) => ({
// 			...prev,
// 			socialLinks,
// 		}));
// 	};

// 	const handleTeamChange = (team) => {
// 		setFormData((prev) => ({
// 			...prev,
// 			team,
// 		}));
// 	};

// 	const handleMarketMetricsChange = (metrics) => {
// 		setFormData((prev) => ({
// 			...prev,
// 			...metrics,
// 		}));
// 	};

// 	const handleFundingMetricsChange = (colorCard) => {
// 		setFormData((prev) => ({
// 			...prev,
// 			colorCard,
// 		}));
// 	};

// 	const handleSubmit = (e) => {
// 		e.preventDefault();
// 		onSave(formData);
// 	};

// 	return (
// 		<motion.div
// 			initial={{ opacity: 0, y: 20 }}
// 			animate={{ opacity: 1, y: 0 }}
// 			transition={{ duration: 0.3 }}
// 		>
// 			<form onSubmit={handleSubmit}>
// 				<Card className="mb-6 border-none bg-[var(--background-primary)]">
// 					<CardHeader>
// 						<CardTitle>Company Information</CardTitle>
// 					</CardHeader>
// 					<CardContent className="space-y-4">
// 						{/* Company Logo add here */}
// 						<LogoUploader initialLogo={formData.logo} onChange={handleChange} />

// 						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 							<div className="space-y-2">
// 								<Label htmlFor="company">Company Name</Label>
// 								<Input
// 									id="company"
// 									name="company"
// 									value={formData.company}
// 									onChange={handleChange}
// 									required
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>

// 							<div className="space-y-2">
// 								<Label htmlFor="tagline">Tagline</Label>
// 								<Input
// 									id="tagline"
// 									name="tagline"
// 									value={formData.tagline}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>
// 						</div>

// 						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 							<div className="space-y-2">
// 								<Label htmlFor="location">Location</Label>
// 								<Input
// 									id="location"
// 									name="location"
// 									value={formData.location}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>

// 							<div className="space-y-2">
// 								<Label htmlFor="startedAtDate">Founded Date</Label>
// 								<Input
// 									id="startedAtDate"
// 									name="startedAtDate"
// 									type="date"
// 									value={formData.startedAtDate}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>
// 						</div>

// 						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// 							<div className="space-y-2">
// 								<Label htmlFor="industryType">Industry</Label>
// 								<Input
// 									id="industryType"
// 									name="industryType"
// 									value={formData.industryType}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>

// 							<div className="space-y-2">
// 								<Label htmlFor="stage">Stage</Label>
// 								<Input
// 									id="stage"
// 									name="stage"
// 									value={formData.stage}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>

// 							<div className="space-y-2">
// 								<Label htmlFor="sector">Sector</Label>
// 								<Input
// 									id="sector"
// 									name="sector"
// 									value={formData.sector}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>
// 						</div>

// 						<div className="space-y-2">
// 							<Label htmlFor="description">Company Description</Label>
// 							<Textarea
// 								id="description"
// 								name="description"
// 								value={formData.description}
// 								onChange={handleChange}
// 								rows={4}
// 								className="border-white/20 bg-[var(--background-tertiary)]"
// 							/>
// 						</div>

// 						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 							<div className="space-y-2">
// 								<Label htmlFor="vision">Vision</Label>
// 								<Textarea
// 									id="vision"
// 									name="vision"
// 									value={formData.vision}
// 									onChange={handleChange}
// 									rows={3}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>

// 							<div className="space-y-2">
// 								<Label htmlFor="mission">Mission</Label>
// 								<Textarea
// 									id="mission"
// 									name="mission"
// 									value={formData.mission}
// 									onChange={handleChange}
// 									rows={3}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>
// 						</div>

// 						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 							<div className="space-y-2">
// 								<Label htmlFor="noOfEmployees">Number of Employees</Label>
// 								<Input
// 									id="noOfEmployees"
// 									name="noOfEmployees"
// 									type="number"
// 									value={formData.noOfEmployees}
// 									onChange={handleChange}
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>

// 							<div className="space-y-2">
// 								<Label htmlFor="keyFocus">Key Focus Areas</Label>
// 								<Input
// 									id="keyFocus"
// 									name="keyFocus"
// 									value={formData.keyFocus}
// 									onChange={handleChange}
// 									placeholder="Separate with commas (e.g., AI, Fintech, SaaS)"
// 									className="border-white/20 bg-[var(--background-tertiary)]"
// 								/>
// 							</div>
// 						</div>
// 					</CardContent>
// 				</Card>

// 				<Tabs
// 					defaultValue="social"
// 					className="mb-6"
// 					onValueChange={setActiveTab}
// 				>
// 					<TabsList className="grid gap-2 grid-cols-2 md:grid-cols-4 justify-center mb-4 px-3 py-4 md:py-0 h-fit md:h-12 bg-[var(--background-primary)] rounded-xl md:rounded-full">
// 						<TabsTrigger
// 							value="social"
// 							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
// 								activeTab === "social"
// 									? "bg-orange-500 hover:bg-orange-600"
// 									: "hover:bg-orange-500/20"
// 							}`}
// 						>
// 							Social Links
// 						</TabsTrigger>
// 						<TabsTrigger
// 							value="team"
// 							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
// 								activeTab === "team"
// 									? "bg-orange-500 hover:bg-orange-600"
// 									: "hover:bg-orange-500/20"
// 							}`}
// 						>
// 							Team Members
// 						</TabsTrigger>
// 						<TabsTrigger
// 							value="market"
// 							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
// 								activeTab === "market"
// 									? "bg-orange-500 hover:bg-orange-600"
// 									: "hover:bg-orange-500/20"
// 							}`}
// 						>
// 							Market Metrics
// 						</TabsTrigger>
// 						<TabsTrigger
// 							value="funding"
// 							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
// 								activeTab === "funding"
// 									? "bg-orange-500 hover:bg-orange-600"
// 									: "hover:bg-orange-500/20"
// 							}`}
// 						>
// 							Funding
// 						</TabsTrigger>
// 					</TabsList>

// 					<TabsContent value="social">
// 						<Card className="border-none bg-[var(--background-primary)]">
// 							<CardHeader>
// 								<CardTitle>Social Links</CardTitle>
// 							</CardHeader>
// 							<CardContent>
// 								<SocialLinksForm
// 									socialLinks={formData.socialLinks}
// 									onChange={handleSocialLinksChange}
// 								/>
// 							</CardContent>
// 						</Card>
// 					</TabsContent>

// 					<TabsContent value="team">
// 						<Card className="border-none bg-[var(--background-primary)]">
// 							<CardHeader>
// 								<CardTitle>Team Members</CardTitle>
// 							</CardHeader>
// 							<CardContent>
// 								<TeamMembersForm
// 									team={formData.team}
// 									onChange={handleTeamChange}
// 								/>
// 							</CardContent>
// 						</Card>
// 					</TabsContent>

// 					<TabsContent value="market">
// 						<Card className="border-none bg-[var(--background-primary)]">
// 							<CardHeader>
// 								<CardTitle>Market Metrics</CardTitle>
// 							</CardHeader>
// 							<CardContent>
// 								<MarketMetricsForm
// 									tam={formData.TAM}
// 									sam={formData.SAM}
// 									som={formData.SOM}
// 									onChange={handleMarketMetricsChange}
// 								/>
// 							</CardContent>
// 						</Card>
// 					</TabsContent>

// 					<TabsContent value="funding">
// 						<Card className="border-none bg-[var(--background-primary)]">
// 							<CardHeader>
// 								<CardTitle>Funding Information</CardTitle>
// 							</CardHeader>
// 							<CardContent>
// 								<FundingMetricsForm
// 									colorCard={formData.colorCard}
// 									onChange={handleFundingMetricsChange}
// 								/>
// 							</CardContent>
// 						</Card>
// 					</TabsContent>
// 				</Tabs>

// 				<div className="flex justify-end space-x-4">
// 					<Button
// 						type="button"
// 						variant="outline"
// 						onClick={onCancel}
// 						className="border-none bg-[var(--background-primary)] cursor-pointer hover:bg-[var(--background-tertiary)]"
// 					>
// 						<X className="mr-2 h-4 w-4" />
// 						Cancel
// 					</Button>
// 					<Button
// 						type="submit"
// 						className="bg-orange-500 hover:bg-orange-600 text-white border-none cursor-pointer"
// 					>
// 						<Save className="mr-2 h-4 w-4" />
// 						Save
// 					</Button>
// 				</div>
// 			</form>
// 		</motion.div>
// 	);
// }

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, X, Loader2 } from "lucide-react";

import LogoUploader from "@/components/StartupSection/Company/forms/components/LogoUploader.jsx";
import SocialLinksForm from "@/components/StartupSection/Company/forms/SocialLinksForm.jsx";
import TeamMembersForm from "@/components/StartupSection/Company/forms/TeamMembersForm.jsx";
import MarketMetricsForm from "@/components/StartupSection/Company/forms/MarketMetricsForm.jsx";
import FundingMetricsForm from "@/components/StartupSection/Company/forms/FundingMetricsForm.jsx";

export default function CompanyProfileForm({
	initialData,
	onSave,
	onCancel,
	isLoading = false,
}) {
	const [activeTab, setActiveTab] = useState("social");
	const [formData, setFormData] = useState(
		initialData || {
			company: "",
			tagline: "",
			logo: "",
			location: "",
			startedAtDate: "",
			industryType: "",
			stage: "",
			sector: "",
			description: "",
			vision: "",
			mission: "",
			noOfEmployees: "",
			keyFocus: "",
			socialLinks: {
				website: "",
				linkedin: "",
				twitter: "",
				facebook: "",
			},
			team: [],
			TAM: "",
			SAM: "",
			SOM: "",
			colorCard: {
				total_investment: "",
				no_of_investers: "",
				last_round_investment: "",
				fund_ask: "",
				valuation: "",
				raised_funds: "",
				last_year_revenue: "",
				target: "",
			},
		}
	);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSocialLinksChange = (socialLinks) => {
		setFormData((prev) => ({
			...prev,
			socialLinks,
		}));
	};

	const handleTeamChange = (team) => {
		setFormData((prev) => ({
			...prev,
			team,
		}));
	};

	const handleMarketMetricsChange = (metrics) => {
		setFormData((prev) => ({
			...prev,
			...metrics,
		}));
	};

	const handleFundingMetricsChange = (colorCard) => {
		setFormData((prev) => ({
			...prev,
			colorCard,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		onSave(formData);
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			<form onSubmit={handleSubmit}>
				<Card className="mb-6 border-none bg-[var(--background-primary)]">
					<CardHeader>
						<CardTitle>
							{initialData
								? "Edit Company Information"
								: "Create Company Profile"}
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						{/* Company Logo */}
						<LogoUploader initialLogo={formData.logo} onChange={handleChange} />

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="company">Company Name *</Label>
								<Input
									id="company"
									name="company"
									value={formData.company}
									onChange={handleChange}
									required
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="tagline">Tagline</Label>
								<Input
									id="tagline"
									name="tagline"
									value={formData.tagline}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="location">Location</Label>
								<Input
									id="location"
									name="location"
									value={formData.location}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="startedAtDate">Founded Date</Label>
								<Input
									id="startedAtDate"
									name="startedAtDate"
									type="date"
									value={formData.startedAtDate}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="space-y-2">
								<Label htmlFor="industryType">Industry</Label>
								<Input
									id="industryType"
									name="industryType"
									value={formData.industryType}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="stage">Stage</Label>
								<Input
									id="stage"
									name="stage"
									value={formData.stage}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="sector">Sector</Label>
								<Input
									id="sector"
									name="sector"
									value={formData.sector}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>
						</div>

						<div className="space-y-2">
							<Label htmlFor="description">Company Description</Label>
							<Textarea
								id="description"
								name="description"
								value={formData.description}
								onChange={handleChange}
								rows={4}
								disabled={isLoading}
								className="border-white/20 bg-[var(--background-tertiary)]"
							/>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="vision">Vision</Label>
								<Textarea
									id="vision"
									name="vision"
									value={formData.vision}
									onChange={handleChange}
									rows={3}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="mission">Mission</Label>
								<Textarea
									id="mission"
									name="mission"
									value={formData.mission}
									onChange={handleChange}
									rows={3}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="noOfEmployees">Number of Employees</Label>
								<Input
									id="noOfEmployees"
									name="noOfEmployees"
									type="number"
									value={formData.noOfEmployees}
									onChange={handleChange}
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="keyFocus">Key Focus Areas</Label>
								<Input
									id="keyFocus"
									name="keyFocus"
									value={formData.keyFocus}
									onChange={handleChange}
									placeholder="Separate with commas (e.g., AI, Fintech, SaaS)"
									disabled={isLoading}
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				<Tabs
					defaultValue="social"
					className="mb-6"
					onValueChange={setActiveTab}
				>
					<TabsList className="grid gap-2 grid-cols-2 md:grid-cols-4 justify-center mb-4 px-3 py-4 md:py-0 h-fit md:h-12 bg-[var(--background-primary)] rounded-xl md:rounded-full">
						<TabsTrigger
							value="social"
							disabled={isLoading}
							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
								activeTab === "social"
									? "bg-orange-500 hover:bg-orange-600"
									: "hover:bg-orange-500/20"
							}`}
						>
							Social Links
						</TabsTrigger>
						<TabsTrigger
							value="team"
							disabled={isLoading}
							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
								activeTab === "team"
									? "bg-orange-500 hover:bg-orange-600"
									: "hover:bg-orange-500/20"
							}`}
						>
							Team Members
						</TabsTrigger>
						<TabsTrigger
							value="market"
							disabled={isLoading}
							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
								activeTab === "market"
									? "bg-orange-500 hover:bg-orange-600"
									: "hover:bg-orange-500/20"
							}`}
						>
							Market Metrics
						</TabsTrigger>
						<TabsTrigger
							value="funding"
							disabled={isLoading}
							className={`w-[150px] mx-auto h-[40px] text-base cursor-pointer rounded-full ${
								activeTab === "funding"
									? "bg-orange-500 hover:bg-orange-600"
									: "hover:bg-orange-500/20"
							}`}
						>
							Funding
						</TabsTrigger>
					</TabsList>

					<TabsContent value="social">
						<Card className="border-none bg-[var(--background-primary)]">
							<CardHeader>
								<CardTitle>Social Links</CardTitle>
							</CardHeader>
							<CardContent>
								<SocialLinksForm
									socialLinks={formData.socialLinks}
									onChange={handleSocialLinksChange}
									disabled={isLoading}
								/>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value="team">
						<Card className="border-none bg-[var(--background-primary)]">
							<CardHeader>
								<CardTitle>Team Members</CardTitle>
							</CardHeader>
							<CardContent>
								<TeamMembersForm
									team={formData.team}
									onChange={handleTeamChange}
									disabled={isLoading}
								/>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value="market">
						<Card className="border-none bg-[var(--background-primary)]">
							<CardHeader>
								<CardTitle>Market Metrics</CardTitle>
							</CardHeader>
							<CardContent>
								<MarketMetricsForm
									tam={formData.TAM}
									sam={formData.SAM}
									som={formData.SOM}
									onChange={handleMarketMetricsChange}
									disabled={isLoading}
								/>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value="funding">
						<Card className="border-none bg-[var(--background-primary)]">
							<CardHeader>
								<CardTitle>Funding Information</CardTitle>
							</CardHeader>
							<CardContent>
								<FundingMetricsForm
									colorCard={formData.colorCard}
									onChange={handleFundingMetricsChange}
									disabled={isLoading}
								/>
							</CardContent>
						</Card>
					</TabsContent>
				</Tabs>

				<div className="flex justify-end space-x-4">
					<Button
						type="button"
						variant="outline"
						onClick={onCancel}
						disabled={isLoading}
						className="border-none bg-[var(--background-primary)] cursor-pointer hover:bg-[var(--background-tertiary)]"
					>
						<X className="mr-2 h-4 w-4" />
						Cancel
					</Button>
					<Button
						type="submit"
						disabled={isLoading}
						className="bg-orange-500 hover:bg-orange-600 text-white border-none cursor-pointer"
					>
						{isLoading ? (
							<>
								<Loader2 className="mr-2 h-4 w-4 animate-spin" />
								{initialData ? "Updating..." : "Creating..."}
							</>
						) : (
							<>
								<Save className="mr-2 h-4 w-4" />
								{initialData ? "Update" : "Create"}
							</>
						)}
					</Button>
				</div>
			</form>
		</motion.div>
	);
}
