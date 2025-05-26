import axiosInstance from "@/lib/Services/axiosHelper.js";
const baseUrl = process.env.NEXT_PUBLIC_API_URL;

// Campaign API Endpoints
const API = Object.freeze({
	getFilteredInvestorsList: `${baseUrl}/campaign/lists/getFilteredInvestorsList`,
	createFilteredInvestorsList: `${baseUrl}/campaign/lists/createFilteredInvestorsList`,
	updateFilteredInvestorsList: `${baseUrl}/campaign/lists/updateFilteredInvestorsList`,
	deleteFilteredInvestorsList: `${baseUrl}/campaign/lists/deleteFilteredInvestorsList`,
	getFilteredInvestorsListById: `${baseUrl}/campaign/lists/getFilteredInvestorsListById`,
	addInvestorToList: `${baseUrl}/campaign/lists/addInvestorToList`,
	removeInvestorFromList: `${baseUrl}/campaign/lists/removeInvestorFromList`,
	addVcToList: `${baseUrl}/campaign/lists/addVcToList`,
	removeVcFromList: `${baseUrl}/campaign/lists/removeVcFromList`,

	createTemplate: `${baseUrl}/campaign/templates/createTemplate`,
	getTemplates: `${baseUrl}/campaign/templates/getTemplates`,
	getTemplateById: `${baseUrl}/campaign/templates/getTemplateById`,
	updateTemplate: `${baseUrl}/campaign/templates/updateTemplate`,
	deleteTemplate: `${baseUrl}/campaign/templates/deleteTemplate`,

	createCampaign: `${baseUrl}/campaign/createCampaign`,
	getCampaigns: `${baseUrl}/campaign/getCampaigns`,
	getCampaign: `${baseUrl}/campaign/getCampaign`,
	updateCampaign: `${baseUrl}/campaign/updateCampaign`,
	deleteCampaign: `${baseUrl}/campaign/deleteCampaign`,
	scheduleCampaign: `${baseUrl}/campaign/scheduleCampaign`,
	runCampaign: `${baseUrl}/campaign/runCampaign`,
});

// Campaign API Functions
// Lists
export async function getFilteredInvestorsList() {
	try {
		const response = await axiosInstance.get(API.getFilteredInvestorsList);
		return response.data;
	} catch (error) {
		console.error("Error fetching filtered investor lists:", error);
		throw error;
	}
}

export const getFilteredInvestorsListById = async (listId) => {
	try {
		const response = await axiosInstance.get(
			`${API.getFilteredInvestorsListById}/${listId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error getting filtered investors list by id:", error);
		throw error;
	}
};

export const createList = async (data) => {
	try {
		const response = await axiosInstance.post(
			API.createFilteredInvestorsList,
			data
		);
		return response.data;
	} catch (error) {
		console.error("Error creating filtered investors list:", error);
		throw error;
	}
};

export const updateList = async (listId, data) => {
	try {
		const response = await axiosInstance.patch(
			`${API.updateFilteredInvestorsList}/${listId}`,
			data
		);
		return response.data;
	} catch (error) {
		console.error("Error updating filtered investors list:", error);
		throw error;
	}
};

export const deleteList = async (listId) => {
	try {
		const response = await axiosInstance.delete(
			`${API.deleteFilteredInvestorsList}/${listId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error deleting filtered investors list:", error);
		throw error;
	}
};

export const addInvestorToList = async (listId, investorId) => {
	try {
		const response = await axiosInstance.post(
			`${API.addInvestorToList}/${listId}/${investorId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error adding investor to list:", error);
		throw error;
	}
};

export const removeInvestorFromList = async (listId, investorId) => {
	try {
		const response = await axiosInstance.post(
			`${API.removeInvestorFromList}/${listId}/${investorId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error removing investor from list:", error);
		throw error;
	}
};

export const addVcToList = async (listId, vcId) => {
	try {
		const response = await axiosInstance.post(
			`${API.addVcToList}/${listId}/${vcId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error adding vc to list:", error);
		throw error;
	}
};

export const removeVcFromList = async (listId, vcId) => {
	try {
		const response = await axiosInstance.post(
			`${API.removeVcFromList}/${listId}/${vcId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error removing vc from list:", error);
		throw error;
	}
};

// Templates
export const createTemplate = async (data) => {
	try {
		const response = await axiosInstance.post(API.createTemplate, data);
		return response.data;
	} catch (error) {
		console.error("Error creating template:", error);
		throw error;
	}
};

export const getTemplates = async () => {
	try {
		const response = await axiosInstance.get(API.getTemplates);
		return response.data;
	} catch (error) {
		console.error("Error getting templates:", error);
		throw error;
	}
};

export const getTemplateById = async (templateId) => {
	try {
		const response = await axiosInstance.get(
			`${API.getTemplateById}/${templateId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error getting template:", error);
		throw error;
	}
};

export const updateTemplate = async (templateId, data) => {
	try {
		const response = await axiosInstance.patch(
			`${API.updateTemplate}/${templateId}`,
			data
		);
		return response.data;
	} catch (error) {
		console.error("Error updating template:", error);
		throw error;
	}
};

export const deleteTemplate = async (templateId) => {
	try {
		const response = await axiosInstance.delete(
			`${API.deleteTemplate}/${templateId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error deleting template:", error);
		throw error;
	}
};

// Campaign
export const createCampaign = async (data) => {
	try {
		const response = await axiosInstance.post(API.createCampaign, data);
		return response.data;
	} catch (error) {
		console.error("Error creating campaign:", error);
		throw error;
	}
};

export const getCampaigns = async () => {
	try {
		const response = await axiosInstance.get(API.getCampaigns);
		return response.data;
	} catch (error) {
		console.error("Error getting campaigns:", error);
		throw error;
	}
};

export const getCampaignById = async (campaignId) => {
	try {
		const response = await axiosInstance.get(
			`${API.getCampaign}/${campaignId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error getting campaign:", error);
		throw error;
	}
};

export const updateCampaign = async (campaignId, data) => {
	try {
		const response = await axiosInstance.patch(
			`${API.updateCampaign}/${campaignId}`,
			data
		);
		return response.data;
	} catch (error) {
		console.error("Error updating campaign:", error);
		throw error;
	}
};

export const deleteCampaign = async (campaignId) => {
	try {
		const response = await axiosInstance.delete(
			`${API.deleteCampaign}/${campaignId}`
		);
		return response.data;
	} catch (error) {
		console.error("Error deleting campaign:", error);
		throw error;
	}
};

export const scheduleCampaign = async (campaignId, scheduledAt) => {
	try {
		const response = await axiosInstance.post(
			`${API.scheduleCampaign}/${campaignId}`,
			{ scheduledAt }
		);
		return response.data;
	} catch (error) {
		console.error("Error scheduling campaign:", error);
		throw error;
	}
};

export const runCampaign = async (campaignId, cc, bcc) => {
	try {
		const response = await axiosInstance.post(
			`${API.runCampaign}/${campaignId}`,
			{ cc, bcc }
		);
		return response.data;
	} catch (error) {
		console.error("Error running campaign:", error);
		throw error;
	}
};
