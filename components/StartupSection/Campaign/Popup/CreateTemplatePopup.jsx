"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import toast from "react-hot-toast";
import { createTemplate, updateTemplate } from "@/lib/Services/campaignService.js";
import { dialogVariants } from "@/lib/animations.js";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

export function CreateTemplatePopup({
	open,
	onOpenChange,
	templateToEdit,
	onSuccess,
}) {
	const [formData, setFormData] = useState({
		templateName: "",
		emailSubject: "",
		emailBody: "",
		folder: "Capital Hub",
		visibility: "Only You",
		pricingType: "Free",
	});
	const [saving, setSaving] = useState(false);
	const quillRef = useRef(null);

	useEffect(() => {
		if (templateToEdit) {
			setFormData({
				templateName: templateToEdit.templateName || "",
				emailSubject: templateToEdit.emailSubject || "",
				emailBody: templateToEdit.emailBody || "",
				folder: templateToEdit.folder || "Capital Hub",
				visibility: templateToEdit.visibility || "Only You",
				pricingType: templateToEdit.pricingType || "Free",
			});
		} else {
			setFormData({
				templateName: "",
				emailSubject: "",
				emailBody: "",
				folder: "Capital Hub",
				visibility: "Only You",
				pricingType: "Free",
			});
		}
	}, [templateToEdit, open]);

	const handleChange = (field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!formData.templateName.trim()) {
			toast.error("Template name is required");
			return;
		}

		if (!formData.emailSubject.trim()) {
			toast.error("Email subject is required");
			return;
		}

		try {
			setSaving(true);

			if (templateToEdit) {
				await updateTemplate(templateToEdit._id, formData);
				toast.success("Template updated successfully");
			} else {
				await createTemplate(formData);
				toast.success("Template created successfully");
			}

			onSuccess();
			onOpenChange(false);
		} catch (error) {
			console.error("Error saving template:", error);
			toast.error("An error occurred while saving the template");
		} finally {
			setSaving(false);
		}
	};

	// React Quill modules configuration
	const modules = {
		toolbar: [
			[{ header: [1, 2, false] }],
			["bold", "italic", "underline", "strike"],
			[{ list: "ordered" }, { list: "bullet" }],
			["link", "image"],
			["clean"],
		],
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
				<motion.div
					variants={dialogVariants}
					initial="hidden"
					animate="visible"
					exit="exit"
				>
					<DialogHeader>
						<DialogTitle>
							{templateToEdit ? "Edit Template" : "Create New Template"}
						</DialogTitle>
					</DialogHeader>

					<form onSubmit={handleSubmit} className="space-y-4 py-4">
						<div className="space-y-2">
							<Label htmlFor="templateName">Template Name</Label>
							<Input
								id="templateName"
								value={formData.templateName}
								onChange={(e) => handleChange("templateName", e.target.value)}
								placeholder="Enter template name"
								disabled={saving}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="emailSubject">Email Subject</Label>
							<Input
								id="emailSubject"
								value={formData.emailSubject}
								onChange={(e) => handleChange("emailSubject", e.target.value)}
								placeholder="Enter email subject"
								disabled={saving}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="emailBody">Email Body</Label>
							<div className="border rounded-md">
								{typeof window !== "undefined" && (
									<ReactQuill
										ref={quillRef}
										theme="snow"
										value={formData.emailBody}
										onChange={(content) => handleChange("emailBody", content)}
										modules={modules}
										className="min-h-[200px]"
									/>
								)}
							</div>
						</div>

						<div className="space-y-2">
							<Label htmlFor="folder">Folder</Label>
							<Select
								value={formData.folder}
								onValueChange={(value) => handleChange("folder", value)}
								disabled={saving}
							>
								<SelectTrigger id="folder">
									<SelectValue placeholder="Select folder" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="Capital Hub">Capital Hub</SelectItem>
									<SelectItem value="Marketing">Marketing</SelectItem>
									<SelectItem value="Sales">Sales</SelectItem>
									<SelectItem value="Support">Support</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="visibility">Visibility</Label>
								<Select
									value={formData.visibility}
									onValueChange={(value) => handleChange("visibility", value)}
									disabled={saving}
								>
									<SelectTrigger id="visibility">
										<SelectValue placeholder="Select visibility" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="Only You">Only You</SelectItem>
										<SelectItem value="Team">Team</SelectItem>
										<SelectItem value="Public">Public</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2">
								<Label htmlFor="pricingType">Free or Paid</Label>
								<Select
									value={formData.pricingType}
									onValueChange={(value) => handleChange("pricingType", value)}
									disabled={saving}
								>
									<SelectTrigger id="pricingType">
										<SelectValue placeholder="Select pricing type" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="Free">Free</SelectItem>
										<SelectItem value="Paid">Paid</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>

						<DialogFooter className="pt-4">
							<Button
								type="button"
								variant="outline"
								onClick={() => onOpenChange(false)}
								disabled={saving}
							>
								Cancel
							</Button>
							<Button
								type="submit"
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
										{templateToEdit ? "Updating..." : "Creating..."}
									</div>
								) : templateToEdit ? (
									"Update Template"
								) : (
									"Save Template"
								)}
							</Button>
						</DialogFooter>
					</form>
				</motion.div>
			</DialogContent>
		</Dialog>
	);
}
