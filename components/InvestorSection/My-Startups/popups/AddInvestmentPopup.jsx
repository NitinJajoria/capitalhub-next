"use client";

import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload } from "lucide-react";

export default function AddInvestmentPopup({ open, onOpenChange, onAdd }) {
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [equity, setEquity] = useState("");
	const [logo, setLogo] = useState(null);
	const [previewUrl, setPreviewUrl] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleLogoChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setLogo(file);
			const reader = new FileReader();
			reader.onloadend = () => {
				setPreviewUrl(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!name.trim()) {
			alert("Please enter a company name");
			return;
		}

		setIsSubmitting(true);

		try {
			// Mock API call to upload logo and save investment
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Create new investment object
			const newInvestment = {
				_id: `inv_${Date.now()}`,
				name,
				description,
				investedEquity: equity,
				logo: previewUrl || null,
			};

			// Add to state via callback
			onAdd(newInvestment);

			// Close dialog and reset form
			resetForm();
			onOpenChange(false);
		} catch (error) {
			console.error("Error adding investment:", error);
			alert("Failed to add investment. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const resetForm = () => {
		setName("");
		setDescription("");
		setEquity("");
		setLogo(null);
		setPreviewUrl("");
	};

	return (
		<Dialog
			open={open}
			onOpenChange={(newOpen) => {
				if (!newOpen) resetForm();
				onOpenChange(newOpen);
			}}
		>
			<DialogContent className="sm:max-w-md bg-[var(--background-primary)] border-white/20">
				<DialogHeader>
					<DialogTitle className="text-xl">Add new Investment</DialogTitle>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="flex justify-center">
						<div className="w-32 h-32 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center bg-[var(--background-secondary)] cursor-pointer overflow-hidden relative">
							{previewUrl ? (
								<img
									src={previewUrl || "/placeholder.svg"}
									alt="Logo preview"
									className="w-full h-full object-cover"
								/>
							) : (
								<>
									<Upload className="w-8 h-8 text-lime-500 mb-2" />
									<span className="text-sm">Upload Image</span>
								</>
							)}
							<input
								type="file"
								id="logo"
								accept="image/*"
								onChange={handleLogoChange}
								className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
							/>
						</div>
					</div>

					<div className="space-y-2">
						<Label htmlFor="name">Company Name</Label>
						<Input
							id="name"
							value={name}
							onChange={(e) => setName(e.target.value)}
							placeholder="Company name..."
							className="bg-[var(--background-secondary)] border-white/20 focus-visible:ring-lime-500"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="description">Description</Label>
						<Textarea
							id="description"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							placeholder="Description..."
							className="bg-[var(--background-secondary)] border-white/20 focus-visible:ring-1 focus-visible:ring-lime-500 h-24 resize-none"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="equity">Equity Percentage</Label>
						<Input
							id="equity"
							value={equity}
							onChange={(e) => setEquity(e.target.value.replace(/[^\d.]/g, ""))}
							placeholder="Equity %"
							className="bg-[var(--background-secondary)] border-white/20 focus-visible:ring-lime-500"
							type="number"
							step="0.01"
							min="0"
							max="100"
						/>
					</div>

					<div className="flex justify-end">
						<Button
							type="submit"
							className="bg-lime-500 hover:bg-lime-600 cursor-pointer"
							disabled={isSubmitting}
						>
							{isSubmitting ? "Saving..." : "Save"}
						</Button>
					</div>
				</form>
			</DialogContent>
		</Dialog>
	);
}
