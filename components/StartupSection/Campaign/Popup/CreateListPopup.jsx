"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import { createList, updateList } from "@/lib/Services/campaignService.js";
import { dialogVariants } from "@/lib/animations.js";

export function CreateListPopup({ open, onOpenChange, listToEdit, onSuccess }) {
	const [formData, setFormData] = useState({
		name: "",
		description: "",
		sharing: "private",
	});
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		if (listToEdit) {
			setFormData({
				name: listToEdit.name || "",
				description: listToEdit.description || "",
				sharing: listToEdit.sharing || "private",
			});
		} else {
			setFormData({
				name: "",
				description: "",
				sharing: "private",
			});
		}
	}, [listToEdit, open]);

	const handleChange = (field, value) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!formData.name.trim()) {
			toast.error("List name is required");
			return;
		}

		try {
			setSaving(true);

			if (listToEdit) {
				await updateList(listToEdit._id, formData);

				toast.success("List updated successfully");
			} else {
				await createList(formData);

				toast.success("List created successfully");
			}

			onSuccess();
			onOpenChange(false);
		} catch (error) {
			console.error("Error saving list:", error);
			toast.error("An error occurred while saving the list");
		} finally {
			setSaving(false);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[425px] bg-[var(--background-primary)] border-none">
				<motion.div
					variants={dialogVariants}
					initial="hidden"
					animate="visible"
					exit="exit"
				>
					<DialogHeader>
						<DialogTitle>
							{listToEdit ? "Edit List" : "Create New List"}
						</DialogTitle>
					</DialogHeader>

					<form onSubmit={handleSubmit} className="space-y-4 py-4">
						<div className="space-y-2">
							<Label htmlFor="name">List Name</Label>
							<Input
								id="name"
								value={formData.name}
								onChange={(e) => handleChange("name", e.target.value)}
								placeholder="Enter list name"
								disabled={saving}
								className="bg-[var(--background-tertiary)] border-none"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="description">Description</Label>
							<Textarea
								id="description"
								value={formData.description}
								onChange={(e) => handleChange("description", e.target.value)}
								placeholder="Enter list description"
								rows={4}
								disabled={saving}
								className="bg-[var(--background-tertiary)] border-none"
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="sharing">Sharing</Label>
							<Select
								value={formData.sharing}
								onValueChange={(value) => handleChange("sharing", value)}
								disabled={saving}
							>
								<SelectTrigger
									id="sharing"
									className="bg-[var(--background-tertiary)] border-none"
								>
									<SelectValue placeholder="Select sharing option" />
								</SelectTrigger>
								<SelectContent className="bg-[var(--background-tertiary)] border-none">
									<SelectItem value="private">Private</SelectItem>
									<SelectItem value="public">Public</SelectItem>
									<SelectItem value="team">Team</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<DialogFooter className="pt-4">
							<Button
								type="button"
								variant="outline"
								onClick={() => onOpenChange(false)}
								disabled={saving}
								className="border-white/20 hover:bg-[var(--background-tertiary)] cursor-pointer"
							>
								Cancel
							</Button>
							<Button
								type="submit"
								disabled={saving}
								className="bg-orange-500 hover:bg-orange-600 cursor-pointer"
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
										{listToEdit ? "Updating..." : "Creating..."}
									</div>
								) : listToEdit ? (
									"Update"
								) : (
									"Create"
								)}
							</Button>
						</DialogFooter>
					</form>
				</motion.div>
			</DialogContent>
		</Dialog>
	);
}
