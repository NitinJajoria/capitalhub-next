"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ListTab } from "@/components/StartupSection/Campaign/ListTab.jsx";
import { TemplateTab } from "@/components/StartupSection/Campaign/TemplateTab.jsx";
import { OutreachTab } from "@/components/StartupSection/Campaign/OutreachTab.jsx";
import { useCampaignData } from "@/hooks/useCampaignData.js";
import { fadeIn } from "@/lib/animations.js";

export default function CampaignPage() {
	const [activeTab, setActiveTab] = useState("list");
	const {
		lists,
		templates,
		campaigns,
		selectedLists,
		setSelectedLists,
		selectedTemplate,
		setSelectedTemplate,
		loading,
		fetchLists,
		fetchTemplates,
		fetchCampaigns,
	} = useCampaignData();

	useEffect(() => {
		const fetchData = async () => {
			try {
				await Promise.all([fetchLists(), fetchTemplates(), fetchCampaigns()]);
			} catch (error) {
				console.error("Error fetching data:", error);
				toast.error("Failed to load campaign data");
			}
		};

		fetchData();
	}, []);

	const handleProceedToTemplates = () => {
		if (selectedLists.length === 0) {
			toast.error("Please select at least one list to proceed");
			return;
		}

		setActiveTab("template");
	};

	const handleProceedToCampaign = () => {
		if (!selectedTemplate) {
			toast.error("Please select a template to proceed");
			return;
		}

		if (selectedLists.length === 0) {
			toast.error("Please select at least one investor list");
			setActiveTab("list");
			return;
		}

		// Navigate to create campaign page
		window.location.href = `/campaign/create?lists=${selectedLists.join(
			","
		)}&template=${selectedTemplate}`;
	};

	return (
		<motion.div
			className="p-6 m-6 bg-[#121212] rounded-lg shadow-md"
			initial="hidden"
			animate="visible"
			variants={fadeIn}
		>
			<Tabs
				value={activeTab}
				onValueChange={setActiveTab}
				className="w-full h-fit"
			>
				<TabsList className="flex justify-start gap-8 py-8 bg-[#1e1e1e]">
					<TabsTrigger
						value="list"
						className={`w-[150px] h-[40px] text-base cursor-pointer rounded-full ${
							activeTab === "list"
								? "bg-orange-500 hover:bg-orange-600"
								: "hover:bg-orange-500/20"
						}`}
					>
						List
					</TabsTrigger>
					<TabsTrigger
						value="template"
						className={`w-[150px] text-base py-3 cursor-pointer rounded-full ${
							activeTab === "template"
								? "bg-orange-500 hover:bg-orange-600"
								: "hover:bg-orange-500/20"
						}`}
					>
						Template
					</TabsTrigger>
					<TabsTrigger
						value="outreach"
						className={`w-[150px] text-base py-3 cursor-pointer rounded-full ${
							activeTab === "outreach"
								? "bg-orange-500 hover:bg-orange-600"
								: "hover:bg-orange-500/20"
						}`}
					>
						Outreach
					</TabsTrigger>
				</TabsList>

				<TabsContent value="list" className="mt-6">
					<ListTab
						lists={lists}
						selectedLists={selectedLists}
						setSelectedLists={setSelectedLists}
						onProceed={handleProceedToTemplates}
						loading={loading}
						onRefresh={fetchLists}
					/>
				</TabsContent>

				<TabsContent value="template" className="mt-6">
					<TemplateTab
						templates={templates}
						selectedTemplate={selectedTemplate}
						setSelectedTemplate={setSelectedTemplate}
						onProceed={handleProceedToCampaign}
						loading={loading}
						onRefresh={fetchTemplates}
					/>
				</TabsContent>

				<TabsContent value="outreach" className="mt-6">
					<OutreachTab
						campaigns={campaigns}
						loading={loading}
						onRefresh={fetchCampaigns}
						lists={lists}
						templates={templates}
						setActiveTab={setActiveTab}
					/>
				</TabsContent>
			</Tabs>
		</motion.div>
	);
}
