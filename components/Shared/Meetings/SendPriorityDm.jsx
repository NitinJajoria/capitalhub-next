"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
	ArrowLeft,
	Star,
	Send,
	ChevronDown,
	ChevronUp,
	Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Dummy data
const dummyFounderData = {
	firstName: "Nitin",
	lastName: "Kumar",
	profilePicture: "/placeholder.svg?height=60&width=60",
	priorityDMPrice: 299,
	rating: 4.8,
};

export default function PriorityDMPage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const params = useParams();
	const router = useRouter();
	const [loading, setLoading] = useState(true);
	const [founderData, setFounderData] = useState(null);
	const [isOrderSummaryOpen, setIsOrderSummaryOpen] = useState(true);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [showSuccess, setShowSuccess] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		question: "",
		mobile: "",
	});
	const [errors, setErrors] = useState({});

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setFounderData(dummyFounderData);
			setLoading(false);
		}, 1000);
	}, []);

	const validateForm = () => {
		const newErrors = {};

		if (!formData.name.trim()) {
			newErrors.name = "Name is required";
		}

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Invalid email format";
		}

		if (!formData.question.trim()) {
			newErrors.question = "Question is required";
		}

		if (!formData.mobile.trim()) {
			newErrors.mobile = "Phone number is required";
		} else if (!/^\d{10}$/.test(formData.mobile)) {
			newErrors.mobile = "Phone number must be 10 digits";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: "" }));
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		setIsSubmitting(true);

		// Simulate API call
		setTimeout(() => {
			setIsSubmitting(false);
			setShowSuccess(true);
			toast.success("Message sent successfully!");
		}, 2000);
	};

	if (loading) {
		return <LoadingSpinner />;
	}

	if (showSuccess) {
		return (
			<div className="min-h-screen flex items-center justify-center p-4">
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					className="max-w-md w-full"
				>
					<Card className="bg-[var(--background-primary)] border-none">
						<CardContent className="text-center p-8">
							<div className="text-6xl mb-4">✅</div>
							<h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
							<p className="text-muted-foreground mb-6">
								Your priority DM has been sent successfully. You'll receive a
								notification when the founder responds.
							</p>
							<Button
								onClick={() => router.push(`/${currentSection}/priority-dms`)}
								className={`w-full bg-${highlightColor} hover:bg-${highlightColor}-600 rounded-full cursor-pointer`}
							>
								View My Messages
							</Button>
						</CardContent>
					</Card>
				</motion.div>
			</div>
		);
	}

	return (
		<div className="min-h-screen">
			<div className="p-8 max-w-4xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
				>
					{/* Header */}
					<div className="flex items-center justify-between mb-8 bg-[var(--background-primary)] rounded-lg p-2">
						<div className="flex items-center gap-4">
							<Button
								variant="ghost"
								size="sm"
								onClick={() => router.back()}
								className="p-2 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
							>
								<ArrowLeft className="h-4 w-4" />
							</Button>
							<div className="flex items-center gap-3">
								<Avatar>
									<AvatarImage
										src={founderData.profilePicture || "/placeholder.svg"}
									/>
									<AvatarFallback>
										{founderData.firstName[0]}
										{founderData.lastName[0]}
									</AvatarFallback>
								</Avatar>
								<span className="font-semibold">
									{founderData.firstName} {founderData.lastName}
								</span>
							</div>
						</div>
						<div className="flex items-center gap-1 pr-4">
							<Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
							<span className="text-sm font-medium">
								{founderData.rating}/5
							</span>
						</div>
					</div>

					{/* Main Content */}
					<Card className="bg-[var(--background-primary)] border-none">
						<CardHeader>
							<CardTitle className={`text-2xl text-${highlightColor}-500`}>
								Have A Question?
							</CardTitle>
							<p className="text-lg text-primary font-medium">Priority DM</p>
							<div className="space-y-2 text-muted-foreground">
								<p>Ask anything related to my expertise.</p>
								<p>I'll try my best to help you out in a detailed answer 😊</p>
								<p className="font-medium">Please ask only one question!</p>
							</div>
						</CardHeader>

						<CardContent className="space-y-6">
							<form onSubmit={handleSubmit} className="flex flex-col space-y-4">
								<div className="space-y-2">
									<Label htmlFor="name">Name</Label>
									<Input
										id="name"
										value={formData.name}
										onChange={(e) => handleInputChange("name", e.target.value)}
										placeholder="Enter your name"
										className={
											errors.name
												? "border-red-500 bg-[var(--background-tertiary)]"
												: `border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-${highlightColor}-500`
										}
									/>
									{errors.name && (
										<p className="text-sm text-red-500">{errors.name}</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="email">Email</Label>
									<Input
										id="email"
										type="email"
										value={formData.email}
										onChange={(e) => handleInputChange("email", e.target.value)}
										placeholder="Enter your email"
										className={
											errors.email
												? "border-red-500 bg-[var(--background-tertiary)]"
												: `border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-${highlightColor}-500`
										}
									/>
									{errors.email && (
										<p className="text-sm text-red-500">{errors.email}</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="question">Your Question</Label>
									<Textarea
										id="question"
										value={formData.question}
										onChange={(e) =>
											handleInputChange("question", e.target.value)
										}
										placeholder="Try asking a detailed question"
										rows={4}
										className={
											errors.question
												? "border-red-500 bg-[var(--background-tertiary)]"
												: `border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-1 focus-visible:ring-${highlightColor}-500`
										}
									/>
									{errors.question && (
										<p className="text-sm text-red-500">{errors.question}</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="mobile">Phone number</Label>
									<div className="flex">
										<div className="flex items-center px-3 border border-r-0 rounded-l-md border-white/20 bg-[var(--background-tertiary)]">
											<span className="text-sm">+91</span>
										</div>
										<Input
											id="mobile"
											type="tel"
											value={formData.mobile}
											onChange={(e) =>
												handleInputChange("mobile", e.target.value)
											}
											placeholder="Enter phone number"
											className={`rounded-l-none ${
												errors.mobile
													? "border-red-500 bg-[var(--background-tertiary)]"
													: `border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-${highlightColor}-500`
											}`}
										/>
									</div>
									{errors.mobile && (
										<p className="text-sm text-red-500">{errors.mobile}</p>
									)}
								</div>

								{/* Order Summary */}
								<Collapsible
									open={isOrderSummaryOpen}
									onOpenChange={setIsOrderSummaryOpen}
								>
									<CollapsibleTrigger asChild>
										<Button
											variant="ghost"
											className="w-full justify-between p-0 h-auto cursor-pointer"
										>
											<h3 className="text-lg font-semibold">Order Summary</h3>
											{isOrderSummaryOpen ? (
												<ChevronUp className="h-4 w-4" />
											) : (
												<ChevronDown className="h-4 w-4" />
											)}
										</Button>
									</CollapsibleTrigger>
									<CollapsibleContent className="space-y-2 mt-4">
										<div className="flex justify-between text-sm">
											<span>1 x Have a question?</span>
											<span>₹{founderData.priorityDMPrice}</span>
										</div>
										<div className="flex justify-between text-sm">
											<span>Platform fee</span>
											<span className="text-green-600">
												<span className="line-through text-muted-foreground mr-1">
													₹49
												</span>
												FREE
											</span>
										</div>
										<div className="border-t border-white/20 pt-2">
											<div className="flex justify-between font-semibold">
												<span>Total</span>
												<span>₹{founderData.priorityDMPrice}</span>
											</div>
										</div>
									</CollapsibleContent>
								</Collapsible>

								<div className="flex items-center gap-2 text-sm text-muted-foreground">
									<Lock className="h-4 w-4" />
									<span>Payments are 100% secure & encrypted</span>
								</div>

								<div className="text-center text-xs text-muted-foreground">
									<a href="#" className="hover:underline">
										Terms
									</a>{" "}
									|{" "}
									<a href="#" className="hover:underline">
										Privacy
									</a>
								</div>

								<div className="text-center text-xs text-muted-foreground">
									Powered by CapitalHub.
								</div>

								<Button
									type="submit"
									className={`w-fit mx-auto bg-${highlightColor}-500 hover:bg-${highlightColor}-600 rounded-full cursor-pointer disabled:bg-${highlightColor}-500/50 disabled:cursor-not-allowed`}
									disabled={isSubmitting}
								>
									{isSubmitting ? (
										"Sending..."
									) : (
										<>
											<Send className="h-4 w-4 mr-2" />
											Send Message
										</>
									)}
								</Button>
							</form>
						</CardContent>
					</Card>
				</motion.div>
			</div>
		</div>
	);
}
