"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { CheckCircle } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function ContactForm() {
	const { currentSection, highlightColor } = useCurrentSection();
	const [formState, setFormState] = useState({
		name: "",
		email: "",
		subject: "",
		category: "",
		message: "",
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormState((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleCategoryChange = (value) => {
		setFormState((prev) => ({
			...prev,
			category: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setIsSubmitting(true);

		// Simulate API call
		setTimeout(() => {
			setIsSubmitting(false);
			setIsSubmitted(true);
			setFormState({
				name: "",
				email: "",
				subject: "",
				category: "",
				message: "",
			});
		}, 1500);
	};

	if (isSubmitted) {
		return (
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				className="text-center py-12"
			>
				<div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
					<CheckCircle className="h-8 w-8 text-green-500" />
				</div>
				<h3 className="text-xl font-medium mb-2">Message Sent!</h3>
				<p className="text-gray-400 mb-6">
					Thank you for reaching out. We'll get back to you as soon as possible.
				</p>
				<Button onClick={() => setIsSubmitted(false)}>
					Send Another Message
				</Button>
			</motion.div>
		);
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-6">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="space-y-2">
					<label htmlFor="name" className="block text-sm font-medium">
						Your Name
					</label>
					<Input
						id="name"
						name="name"
						value={formState.name}
						onChange={handleChange}
						required
						placeholder="Enter your name"
						className="bg-[var(--background-tertiary)] border-none"
					/>
				</div>
				<div className="space-y-2">
					<label htmlFor="email" className="block text-sm font-medium">
						Email Address
					</label>
					<Input
						id="email"
						name="email"
						type="email"
						value={formState.email}
						onChange={handleChange}
						required
						placeholder="Enter your email"
						className="bg-[var(--background-tertiary)] border-none"
					/>
				</div>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="space-y-2">
					<label htmlFor="subject" className="block text-sm font-medium">
						Subject
					</label>
					<Input
						id="subject"
						name="subject"
						value={formState.subject}
						onChange={handleChange}
						required
						placeholder="Enter subject"
						className="bg-[var(--background-tertiary)] border-none"
					/>
				</div>
				<div className="space-y-2">
					<label htmlFor="category" className="block text-sm font-medium">
						Category
					</label>
					<Select
						value={formState.category}
						onValueChange={handleCategoryChange}
						required
					>
						<SelectTrigger className="bg-[var(--background-tertiary)] border-none">
							<SelectValue placeholder="Select category" />
						</SelectTrigger>
						<SelectContent className="bg-[var(--background-tertiary)] border-white/20">
							<SelectItem
								value="general"
								className="bg-[var(--background-secondary)]"
							>
								General Inquiry
							</SelectItem>
							<SelectItem
								value="technical"
								className="bg-[var(--background-secondary)]"
							>
								Technical Support
							</SelectItem>
							<SelectItem
								value="billing"
								className="bg-[var(--background-secondary)]"
							>
								Billing
							</SelectItem>{" "}
							<SelectItem
								value="feedback"
								className="bg-[var(--background-secondary)]"
							>
								Feedback
							</SelectItem>
							<SelectItem
								value="other"
								className="bg-[var(--background-secondary)]"
							>
								Other
							</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>

			<div className="space-y-2">
				<label htmlFor="message" className="block text-sm font-medium">
					Message
				</label>
				<Textarea
					id="message"
					name="message"
					value={formState.message}
					onChange={handleChange}
					required
					placeholder="Enter your message"
					className="min-h-[150px] bg-[var(--background-tertiary)] border-none"
				/>
			</div>

			<Button
				type="submit"
				className={`bg-${highlightColor}-500 hover:bg-${highlightColor}-600`}
				disabled={isSubmitting}
			>
				{isSubmitting ? "Sending..." : "Send Message"}
			</Button>
		</form>
	);
}
