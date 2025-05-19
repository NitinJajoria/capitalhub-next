"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { CreateTemplatePopup } from "@/components/StartupSection/Campaign/Popup/CreateTemplatePopup.jsx";
import toast from "react-hot-toast";
import { deleteTemplate } from "@/lib/Services/campaignService.js";
import { fadeIn, templateCardVariants } from "@/lib/animations.js";
import { TemplateSkeleton } from "@/components/StartupSection/Campaign/Skeletons/TemplateSkeleton.jsx";

export function TemplateTab({
	templates,
	selectedTemplate,
	setSelectedTemplate,
	onProceed,
	loading,
	onRefresh,
}) {
	const [openCreateTemplate, setOpenCreateTemplate] = useState(false);
	const [templateToEdit, setTemplateToEdit] = useState(null);
	const user =
		typeof window !== "undefined"
			? JSON.parse(localStorage.getItem("loggedInUser") || "{}")
			: {};

	const handleOpenPopup = () => {
		setTemplateToEdit(null);
		setOpenCreateTemplate(true);
	};

	const handleEditTemplate = (template) => {
		setTemplateToEdit(template);
		setOpenCreateTemplate(true);
	};

	const handleDeleteTemplate = async (templateId) => {
		try {
			const response = await deleteTemplate(templateId);
			if (response.status === 200) {
				toast({
					title: "Success",
					description: "Template deleted successfully",
				});
				if (selectedTemplate === templateId) {
					setSelectedTemplate(null);
				}
				onRefresh();
			} else {
				toast({
					variant: "destructive",
					title: "Error",
					description: response.message || "Failed to delete template",
				});
			}
		} catch (error) {
			console.error("Error deleting template:", error);
			toast({
				variant: "destructive",
				title: "Error",
				description: "An error occurred while deleting the template",
			});
		}
	};

	return (
		<motion.div
			className="space-y-6"
			variants={fadeIn}
			initial="hidden"
			animate="visible"
		>
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-bold">Email Templates</h2>
				<div className="flex space-x-3">
					{selectedTemplate && (
						<Button
							onClick={onProceed}
							disabled={loading}
							className="bg-orange-500 hover:bg-orange-600"
						>
							Proceed with Selected Template
						</Button>
					)}
					<Button
						onClick={handleOpenPopup}
						disabled={loading}
						className="bg-orange-500 hover:bg-orange-600"
					>
						Create New Template
					</Button>
				</div>
			</div>

			{loading ? (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<TemplateSkeleton count={4} />
				</div>
			) : templates.length === 0 ? (
				<div className="flex flex-col items-center justify-center h-64 border rounded-lg bg-muted/20">
					<div className="text-4xl mb-4">📝</div>
					<h3 className="text-xl font-semibold mb-2">No templates yet</h3>
					<p className="text-muted-foreground">
						Create your first email template to get started with campaigns
					</p>
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<AnimatePresence>
						{templates.map((template) => (
							<motion.div
								key={template._id}
								variants={templateCardVariants}
								initial="hidden"
								animate="visible"
								exit="exit"
								layout
								whileHover={{ scale: 1.02 }}
								transition={{ type: "spring", stiffness: 300, damping: 20 }}
							>
								<Card
									className={`border-none bg-[#1e1e1e] cursor-pointer h-full transition-all ${
										selectedTemplate === template._id
											? "border-2 border-orange-500 shadow-lg"
											: "hover:border-orange-200"
									}`}
									onClick={() => setSelectedTemplate(template._id)}
								>
									<CardHeader>
										<CardTitle className="line-clamp-1">
											{template.templateName}
										</CardTitle>
									</CardHeader>
									<CardContent className="space-y-2">
										<p className="text-sm text-muted-foreground line-clamp-1">
											<span className="font-medium">Subject:</span>{" "}
											{template.emailSubject}
										</p>
										<p className="text-sm text-muted-foreground">
											<span className="font-medium">Created by:</span>{" "}
											{template.userId === user?._id ? "You" : "Capital Hub"}
										</p>
									</CardContent>
									<CardFooter className="flex justify-between">
										<Button
											variant={
												selectedTemplate === template._id
													? "default"
													: "outline"
											}
											size="sm"
											className={
												selectedTemplate === template._id
													? "bg-orange-500 hover:bg-orange-600"
													: "border-none bg-[#ffffff1a] hover:bg-[#fff3]"
											}
											onClick={(e) => {
												e.stopPropagation();
												setSelectedTemplate(template._id);
											}}
										>
											{selectedTemplate === template._id
												? "Selected"
												: "Select"}
										</Button>

										{template.userId === user?._id && (
											<div className="flex space-x-2">
												<Button
													variant="ghost"
													size="icon"
													onClick={(e) => {
														e.stopPropagation();
														handleEditTemplate(template);
													}}
													className="h-8 w-8 rounded-full bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 hover:text-amber-600"
												>
													<Pencil className="h-4 w-4" />
												</Button>
												<Button
													variant="ghost"
													size="icon"
													onClick={(e) => {
														e.stopPropagation();
														handleDeleteTemplate(template._id);
													}}
													className="h-8 w-8 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-600"
												>
													<Trash2 className="h-4 w-4" />
												</Button>
											</div>
										)}
									</CardFooter>
								</Card>
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			)}

			<CreateTemplatePopup
				open={openCreateTemplate}
				onOpenChange={setOpenCreateTemplate}
				templateToEdit={templateToEdit}
				onSuccess={onRefresh}
			/>
		</motion.div>
	);
}
