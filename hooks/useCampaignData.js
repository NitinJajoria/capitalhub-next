"use client";

import { useState } from "react";
import {
	getFilteredInvestorsList,
	getTemplates,
	getCampaigns,
} from "@/lib/Services/campaignService.js";

export function useCampaignData() {
	const [lists, setLists] = useState([]);
	const [templates, setTemplates] = useState([]);
	const [campaigns, setCampaigns] = useState([]);
	const [selectedLists, setSelectedLists] = useState([]);
	const [selectedTemplate, setSelectedTemplate] = useState(null);
	const [loading, setLoading] = useState(false);

	const fetchLists = async () => {
		try {
			setLoading(true);
			const response = await getFilteredInvestorsList();
			if (response.list) {
				setLists(response.list);
			}
			return response.list;
		} catch (error) {
			console.error("Error fetching lists:", error);
			throw error;
		} finally {
			setLoading(false);
		}
	};

	const fetchTemplates = async () => {
		try {
			setLoading(true);
			const response = await getTemplates();
			if (response.status === 200) {
				setTemplates(response.templates);
			}
			return response.templates;
		} catch (error) {
			console.error("Error fetching templates:", error);
			throw error;
		} finally {
			setLoading(false);
		}
	};

	const fetchCampaigns = async () => {
		try {
			setLoading(true);
			const response = await getCampaigns();
			if (response.status === 200) {
				setCampaigns(response.campaigns);
			}
			return response.campaigns;
		} catch (error) {
			console.error("Error fetching campaigns:", error);
			throw error;
		} finally {
			setLoading(false);
		}
	};

	return {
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
	};
}
