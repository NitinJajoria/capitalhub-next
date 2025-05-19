"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import {
	getTemplateById,
	getFilteredInvestorsListById,
	createCampaign,
} from "@/lib/campaignService.js";
import { fadeIn } from "@/lib/animations.js";
import { SuccessPopup } from "@/components/StartupSection/Campaign/Popup/SuccessPopup.jsx";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

export default function CreateCampaignPage() {
	const router = useRouter();
	const searchParams = useSearchParams();

	const selectedLists = searchParams.get("lists")?.split(",") || [];
	const selectedTemplate = searchParams.get("template") || null;

	const [campaignData, setCampaignData] = useState({
		campaignName: "",
		investorLists: selectedLists,
		template: selectedTemplate,
		emailSubject: "",
		emailBody: "",
		cc: [],
		bcc: [],
	});

	const [listsInfo, setListsInfo] = useState([]);
	const [templateInfo, setTemplateInfo] = useState(null);
	const [totalInvestors, setTotalInvestors] = useState(0);
	const [totalVcs, setTotalVcs] = useState(0);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [showSuccessDialog, setShowSuccessDialog] = useState(false);
	const [createdCampaignId, setCreatedCampaignId] = useState(null);

	const user =
		typeof window !== "undefined"
			? JSON.parse(localStorage.getItem("loggedInUser") || "{}")
			: {};
	const loggedInUserEmail = user?.email || "";

	useEffect(() => {
		if (loggedInUserEmail) {
			setCampaignData((prev) => ({
				...prev,
				cc: [loggedInUserEmail],
			}));
		}
	}, [loggedInUserEmail]);

	useEffect(() => {
		const init = async () => {
			setLoading(true);

			if (!selectedLists.length || !selectedTemplate) {
				toast.error("Required information is missing");
				router.push("/campaign");
				return;
			}

			try {
				await Promise.all([fetchListsInfo(), fetchTemplateInfo()]);
			} catch (err) {
				console.error("Error initializing campaign:", err);
				toast.error("Failed to load campaign data");
			} finally {
				setLoading(false);
			}
		};

		init();
	}, [selectedLists, selectedTemplate]);

	const fetchListsInfo = async () => {
		try {
			const listsData = [];
			const uniqueInvestorIds = new Set();
			const vcEmails = new Set();
			let totalVcs = 0;

			for (const listId of selectedLists) {
				const response = await getFilteredInvestorsListById(listId);
				if (response.status === 200) {
					listsData.push(response.list);
					response.list.investors?.forEach((investor) => {
						uniqueInvestorIds.add(investor._id || investor.id);
					});

					// Extract VC emails from the list
					if (response.list.vcs && response.list.vcs.length > 0) {
						totalVcs += response.list.vcs.length;
						response.list.vcs.forEach((vc) => {
							if (vc.people && Array.isArray(vc.people)) {
								vc.people.forEach((person) => {
									if (person.c_email) {
										vcEmails.add(person.c_email);
									}
								});
							}
						});
					}
				}
			}

			setListsInfo(listsData);
			setTotalInvestors(uniqueInvestorIds.size);
			setTotalVcs(totalVcs);
		} catch (error) {
			console.error("Error fetching lists info:", error);
			throw error;
		}
	};

	const fetchTemplateInfo = async () => {
		try {
			const response = await getTemplateById(selectedTemplate);
			if (response.status === 200 && response.template) {
				setTemplateInfo(response.template);
				setCampaignData((prev) => ({
					...prev,
					emailSubject: response.template.emailSubject || "",
					emailBody: response.template.emailBody || "",
				}));
			} else {
				throw new Error("Template not found");
			}
		} catch (error) {
			console.error("Error fetching template info:", error);
			throw error;
		}
	};

	const handleGoBack = () => {
		router.push("/campaign");
	};

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setCampaignData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleEditorChange = (content) => {
		setCampaignData((prev) => ({
			...prev,
			emailBody: content,
		}));
	};

	const handleEmailKeyDown = (e, type) => {
		if (e.key === "Enter") {
			e.preventDefault();
			const email = e.target.value.trim();

			// Basic email validation
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (!emailRegex.test(email)) {
				toast.error("Please enter a valid email address");
				return;
			}

			// Check if email already exists in the list
			if (campaignData[type].includes(email)) {
				toast.error("This email is already added");
				e.target.value = "";
				return;
			}

			setCampaignData((prev) => ({
				...prev,
				[type]: [...prev[type], email],
			}));
			e.target.value = "";
		}
	};

	const handleRemoveEmail = (type, index) => {
		setCampaignData((prev) => ({
			...prev,
			[type]: prev[type].filter((_, i) => i !== index),
		}));
	};

	const handleCreateCampaign = async () => {
		if (!campaignData.campaignName) {
			toast.error("Please enter a campaign name");
			return;
		}

		try {
			setSaving(true);
			const response = await createCampaign({
				campaignName: campaignData.campaignName,
				investorLists: selectedLists,
				template: selectedTemplate,
				emailSubject: campaignData.emailSubject,
				emailBody: campaignData.emailBody,
				campaignStatus: "draft",
				cc: campaignData.cc,
				bcc: campaignData.bcc,
			});

			if (response.status === 201) {
				setCreatedCampaignId(response.campaign._id);
				setShowSuccessDialog(true);
			} else {
				toast.error(response.message || "Failed to create campaign");
			}
		} catch (error) {
			console.error("Error creating campaign:", error);
			toast.error("An error occurred while creating the campaign");
		} finally {
			setSaving(false);
		}
	};

	if (loading) {
		return (
			<div className="container mx-auto p-6 animate-pulse">
				<div className="h-8 w-40 bg-muted rounded mb-6" />
				<div className="h-32 bg-muted rounded mb-6" />
				<div className="h-10 w-1/2 bg-muted rounded mb-4" />
				<div className="h-8 w-full bg-muted rounded mb-4" />
				<div className="h-64 bg-muted rounded mb-6" />
				<div className="h-10 w-40 bg-muted rounded ml-auto" />
			</div>
		);
	}

	return (
		<motion.div
			className="container mx-auto p-6"
			variants={fadeIn}
			initial="hidden"
			animate="visible"
		>
			<div className="flex items-center mb-6">
				<Button
					variant="ghost"
					onClick={handleGoBack}
					className="flex items-center gap-2"
				>
					<ArrowLeft className="h-4 w-4" />
					Back to Campaign
				</Button>
			</div>

			<div className="space-y-8">
				<Card>
					<CardHeader>
						<CardTitle>Campaign Summary</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">Total Lists</p>
								<p className="text-2xl font-bold">{listsInfo.length}</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">Total Investors</p>
								<p className="text-2xl font-bold">{totalInvestors}</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">Total VCs</p>
								<p className="text-2xl font-bold">{totalVcs}</p>
							</div>
							<div className="space-y-1">
								<p className="text-sm text-muted-foreground">Template</p>
								<p className="text-lg font-medium truncate">
									{templateInfo?.templateName}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>

				<div className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="campaignName">Campaign Name</Label>
						<Input
							id="campaignName"
							name="campaignName"
							value={campaignData.campaignName}
							onChange={handleInputChange}
							placeholder="Enter campaign name"
						/>
					</div>

					<Card>
						<CardHeader>
							<CardTitle>Compose Email</CardTitle>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="space-y-2">
								<Label htmlFor="emailSubject">Subject</Label>
								<Input
									id="emailSubject"
									name="emailSubject"
									value={campaignData.emailSubject}
									onChange={handleInputChange}
									placeholder="Enter email subject"
								/>
							</div>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div className="space-y-2">
									<Label>CC</Label>
									<div className="flex flex-wrap gap-2 p-2 border rounded-md min-h-10">
										{campaignData.cc.map((email, index) => (
											<Badge
												key={index}
												variant="secondary"
												className="flex items-center gap-1"
											>
												{email}
												<Button
													variant="ghost"
													size="icon"
													className="h-4 w-4 rounded-full"
													onClick={() => handleRemoveEmail("cc", index)}
												>
													<X className="h-3 w-3" />
												</Button>
											</Badge>
										))}
										<Input
											className="border-0 flex-1 min-w-[120px] h-7 p-0 placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
											placeholder="Add CC email and press Enter"
											onKeyDown={(e) => handleEmailKeyDown(e, "cc")}
										/>
									</div>
								</div>

								<div className="space-y-2">
									<Label>BCC</Label>
									<div className="flex flex-wrap gap-2 p-2 border rounded-md min-h-10">
										{campaignData.bcc.map((email, index) => (
											<Badge
												key={index}
												variant="secondary"
												className="flex items-center gap-1"
											>
												{email}
												<Button
													variant="ghost"
													size="icon"
													className="h-4 w-4 rounded-full"
													onClick={() => handleRemoveEmail("bcc", index)}
												>
													<X className="h-3 w-3" />
												</Button>
											</Badge>
										))}
										<Input
											className="border-0 flex-1 min-w-[120px] h-7 p-0 placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
											placeholder="Add BCC email and press Enter"
											onKeyDown={(e) => handleEmailKeyDown(e, "bcc")}
										/>
									</div>
								</div>
							</div>

							<div className="space-y-2">
								<Label>Email Content</Label>
								<div className="border rounded-md">
									{typeof window !== "undefined" && (
										<ReactQuill
											theme="snow"
											value={campaignData.emailBody}
											onChange={handleEditorChange}
											placeholder="Compose your email..."
											className="min-h-[300px]"
										/>
									)}
								</div>
							</div>
						</CardContent>
					</Card>

					<div className="flex justify-end">
						<Button
							onClick={handleCreateCampaign}
							disabled={saving}
							className="bg-orange-500 hover:bg-orange-600"
						>
							{saving ? (
								<div className="flex items-center">
									<svg
										className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<circle
											className="opacity-25"
											cx="12"
											cy="12"
											r="10"
											stroke="currentColor"
											strokeWidth="4"
										></circle>
										<path
											className="opacity-75"
											fill="currentColor"
											d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
										></path>
									</svg>
									Creating Campaign...
								</div>
							) : (
								"Create Campaign"
							)}
						</Button>
					</div>
				</div>
			</div>

			<SuccessPopup
				open={showSuccessDialog}
				onOpenChange={setShowSuccessDialog}
				campaignId={createdCampaignId}
				onSuccess={() => router.push("/campaign")}
			/>
		</motion.div>
	);
}
