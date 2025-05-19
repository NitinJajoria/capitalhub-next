// Campaign service functions

// Lists
export async function getFilteredInvestorsList() {
	try {
		const response = await fetch("/api/campaign/lists");
		return await response.json();
	} catch (error) {
		console.error("Error fetching lists:", error);
		throw error;
	}
}

export async function getFilteredInvestorsListById(listId) {
	try {
		const response = await fetch(`/api/campaign/lists/${listId}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching list:", error);
		throw error;
	}
}

export async function createList(listData) {
	try {
		const response = await fetch("/api/campaign/lists", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(listData),
		});
		return await response.json();
	} catch (error) {
		console.error("Error creating list:", error);
		throw error;
	}
}

export async function updateList(listId, listData) {
	try {
		const response = await fetch(`/api/campaign/lists/${listId}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(listData),
		});
		return await response.json();
	} catch (error) {
		console.error("Error updating list:", error);
		throw error;
	}
}

export async function deleteList(listId) {
	try {
		const response = await fetch(`/api/campaign/lists/${listId}`, {
			method: "DELETE",
		});
		return await response.json();
	} catch (error) {
		console.error("Error deleting list:", error);
		throw error;
	}
}

// Templates
export async function getTemplates() {
	try {
		const response = await fetch("/api/campaign/templates");
		return await response.json();
	} catch (error) {
		console.error("Error fetching templates:", error);
		throw error;
	}
}

export async function getTemplateById(templateId) {
	try {
		const response = await fetch(`/api/campaign/templates/${templateId}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching template:", error);
		throw error;
	}
}

export async function createTemplate(templateData) {
	try {
		const response = await fetch("/api/campaign/templates", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(templateData),
		});
		return await response.json();
	} catch (error) {
		console.error("Error creating template:", error);
		throw error;
	}
}

export async function updateTemplate(templateId, templateData) {
	try {
		const response = await fetch(`/api/campaign/templates/${templateId}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(templateData),
		});
		return await response.json();
	} catch (error) {
		console.error("Error updating template:", error);
		throw error;
	}
}

export async function deleteTemplate(templateId) {
	try {
		const response = await fetch(`/api/campaign/templates/${templateId}`, {
			method: "DELETE",
		});
		return await response.json();
	} catch (error) {
		console.error("Error deleting template:", error);
		throw error;
	}
}

// Campaigns
export async function getCampaigns() {
	try {
		const response = await fetch("/api/campaign");
		return await response.json();
	} catch (error) {
		console.error("Error fetching campaigns:", error);
		throw error;
	}
}

export async function getCampaignById(campaignId) {
	try {
		const response = await fetch(`/api/campaign/${campaignId}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching campaign:", error);
		throw error;
	}
}

export async function createCampaign(campaignData) {
	try {
		const response = await fetch("/api/campaign", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(campaignData),
		});
		return await response.json();
	} catch (error) {
		console.error("Error creating campaign:", error);
		throw error;
	}
}

export async function updateCampaign(campaignId, campaignData) {
	try {
		const response = await fetch(`/api/campaign/${campaignId}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(campaignData),
		});
		return await response.json();
	} catch (error) {
		console.error("Error updating campaign:", error);
		throw error;
	}
}

export async function deleteCampaign(campaignId) {
	try {
		const response = await fetch(`/api/campaign/${campaignId}`, {
			method: "DELETE",
		});
		return await response.json();
	} catch (error) {
		console.error("Error deleting campaign:", error);
		throw error;
	}
}

export async function scheduleCampaign(campaignId, scheduledDateTime) {
	try {
		const response = await fetch(`/api/campaign/${campaignId}/schedule`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ scheduledAt: scheduledDateTime }),
		});
		return await response.json();
	} catch (error) {
		console.error("Error scheduling campaign:", error);
		throw error;
	}
}

export async function runCampaign(campaignId) {
	try {
		const response = await fetch(`/api/campaign/${campaignId}/run`, {
			method: "POST",
		});
		return await response.json();
	} catch (error) {
		console.error("Error running campaign:", error);
		throw error;
	}
}
