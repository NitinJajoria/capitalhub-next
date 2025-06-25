"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

export default function CreateEventPopup({ isOpen, onClose, onSubmit }) {
	const { currentSection, highlightColor } = useCurrentSection();
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		duration: 30,
		eventType: "Public",
		price: 0,
	});

	const handleSubmit = (e) => {
		e.preventDefault();
		onSubmit(formData);
		setFormData({
			title: "",
			description: "",
			duration: 30,
			eventType: "Public",
			price: 0,
		});
	};

	const handleChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-[425px] bg-[var(--background-primary)] border-none">
				<DialogHeader>
					<DialogTitle>Create New Event</DialogTitle>
				</DialogHeader>

				<motion.form
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					onSubmit={handleSubmit}
					className="space-y-4"
				>
					<div className="space-y-2">
						<Label htmlFor="title">Event Title</Label>
						<Input
							id="title"
							value={formData.title}
							onChange={(e) => handleChange("title", e.target.value)}
							placeholder="Please enter event title"
							className={`border-white/20 bg-[var(--background-secondary)] focus-visible:ring-${highlightColor}-500`}
							required
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="description">Description</Label>
						<Textarea
							id="description"
							value={formData.description}
							onChange={(e) => handleChange("description", e.target.value)}
							rows={3}
							placeholder="Please enter event description"
							className={`border-white/20 bg-[var(--background-secondary)] focus-visible:ring-1 focus-visible:ring-${highlightColor}-500`}
						/>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="duration">Duration (minutes)</Label>
							<Input
								id="duration"
								type="number"
								value={formData.duration}
								onChange={(e) =>
									handleChange("duration", Number.parseInt(e.target.value))
								}
								min="1"
								required
								className={`border-white/20 bg-[var(--background-secondary)] focus-visible:ring-${highlightColor}-500`}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="price">Price (₹)</Label>
							<Input
								id="price"
								type="number"
								value={formData.price}
								onChange={(e) =>
									handleChange("price", Number.parseInt(e.target.value))
								}
								min="0"
								className={`border-white/20 bg-[var(--background-secondary)] focus-visible:ring-${highlightColor}-500`}
							/>
						</div>
					</div>

					<div className="space-y-2">
						<Label>Event Type</Label>
						<Select
							value={formData.eventType}
							onValueChange={(value) => handleChange("eventType", value)}
						>
							<SelectTrigger className="border-white/20 bg-[var(--background-secondary)]">
								<SelectValue />
							</SelectTrigger>
							<SelectContent className="border-white/20 bg-[var(--background-secondary)]">
								<SelectItem
									value="Public"
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									Public
								</SelectItem>
								<SelectItem
									value="Private"
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									Private
								</SelectItem>
								<SelectItem
									value="Pitch Day"
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									Pitch Day
								</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div className="flex gap-2 pt-4">
						<Button
							type="submit"
							className={`flex-1 bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
						>
							Create Event
						</Button>
						<Button
							type="button"
							variant="outline"
							onClick={onClose}
							className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer border-none"
						>
							Cancel
						</Button>
					</div>
				</motion.form>
			</DialogContent>
		</Dialog>
	);
}
