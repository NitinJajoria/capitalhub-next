"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";
import { current } from "@reduxjs/toolkit";

// Dummy data
const dummyQuestionData = {
	id: "679cc8c77c1d06e456f23234",
	question:
		"How do you approach product-market fit validation for B2B SaaS products? I'm particularly interested in understanding the key metrics you track and the methodologies you use to validate assumptions before building features.",
	isAnswered: true,
	answer: "Dummy answer",
	asker: {
		name: "John Doe",
		email: "john.doe@example.com",
		profilePicture: "/placeholder.svg?height=60&width=60",
	},
	founder: {
		firstName: "Nitin",
		lastName: "Kumar",
		profilePicture: "/placeholder.svg?height=60&width=60",
		rating: 4.8,
	},
	createdAt: "2024-01-15T10:30:00Z",
};

export default function DetailedQuestionPage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const params = useParams();
	const router = useRouter();
	const [loading, setLoading] = useState(true);
	const [questionData, setQuestionData] = useState(null);
	const [answer, setAnswer] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isFounder, setIsFounder] = useState(false);

	useEffect(() => {
		// Determine if this is a founder or user route
		const path = window.location.pathname;
		setIsFounder(
			path.includes(`/${currentSection}/priority-dms/founder/question/`)
		);

		// Simulate API call
		setTimeout(() => {
			setQuestionData(dummyQuestionData);
			setAnswer(dummyQuestionData.answer);
			setLoading(false);
		}, 1000);
	}, []);

	const handleSubmitAnswer = async (e) => {
		e.preventDefault();

		if (!answer.trim()) {
			toast.error("Please enter an answer");
			return;
		}

		setIsSubmitting(true);

		// Simulate API call
		setTimeout(() => {
			setIsSubmitting(false);
			setQuestionData((prev) => ({ ...prev, isAnswered: true, answer }));
			toast.success("Answer sent successfully!");
		}, 1000);
	};

	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	if (loading) {
		return <LoadingSpinner />;
	}

	return (
		<div className="min-h-fit">
			<div className="p-8 max-w-4xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
				>
					{/* Header */}
					<div className="flex items-center justify-between mb-8 bg-[var(--background-primary)] rounded-lg p-2 shadow-md">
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
										src={
											questionData.asker.profilePicture || "/placeholder.svg"
										}
									/>
									<AvatarFallback>
										<User className="h-4 w-4" />
									</AvatarFallback>
								</Avatar>
								<div>
									<span className="font-semibold">
										{questionData.asker.name}
									</span>
									<p className="text-sm text-muted-foreground">
										{questionData.asker.email}
									</p>
								</div>
							</div>
						</div>
						<div className="flex items-center gap-2">
							<Badge
								variant={questionData.isAnswered ? "default" : "secondary"}
								className="w-fit bg-[var(--background-secondary)]"
							>
								{questionData.isAnswered ? "Answered" : "Pending"}
							</Badge>
							<div className="flex items-center gap-1 pr-4">
								<Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
								<span className="text-sm font-medium">
									{questionData.founder.rating}/5
								</span>
							</div>
						</div>
					</div>

					<div className="grid gap-6">
						{/* Question Section */}
						<Card className="bg-[var(--background-primary)] border-none">
							<CardHeader>
								<div className="flex items-center justify-between">
									<CardTitle>Question</CardTitle>
									<span className="text-sm text-muted-foreground">
										{formatDate(questionData.createdAt)}
									</span>
								</div>
							</CardHeader>
							<CardContent>
								<p className="text-lg leading-relaxed">
									{questionData.question}
								</p>
							</CardContent>
						</Card>

						{/* Answer Section */}
						<Card className="bg-[var(--background-primary)] border-none">
							<CardHeader>
								<CardTitle>
									{isFounder && !questionData.isAnswered
										? "Your Answer"
										: "Answer"}
								</CardTitle>
							</CardHeader>
							<CardContent>
								{questionData.isAnswered ? (
									<div className="space-y-4">
										<p className="text-lg leading-relaxed">
											{questionData.answer}
										</p>
										{isFounder && (
											<Badge variant="outline" className="w-fit">
												Answer sent successfully
											</Badge>
										)}
									</div>
								) : isFounder ? (
									<form onSubmit={handleSubmitAnswer} className="space-y-4">
										<Textarea
											value={answer}
											onChange={(e) => setAnswer(e.target.value)}
											placeholder="Type your detailed answer here..."
											rows={8}
											className={`resize-none border-white/20 bg-[var(--background-secondary)] focus-visible:ring-0 focus-visible:ring-offset-0 focus:border-${highlightColor}-500`}
										/>
										<div className="flex gap-2">
											<Button
												type="submit"
												disabled={isSubmitting || !answer.trim()}
												className={`bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
											>
												{isSubmitting ? (
													"Sending..."
												) : (
													<>
														<Send className="h-4 w-4 mr-2" />
														Submit Answer
													</>
												)}
											</Button>
											<Button
												type="button"
												variant="outline"
												onClick={() => setAnswer("")}
												disabled={isSubmitting}
												className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] border-none cursor-pointer"
											>
												Clear
											</Button>
										</div>
									</form>
								) : (
									<div className="text-center py-8">
										<div className="text-muted-foreground">
											<p className="text-lg mb-2">⏳ Waiting for response</p>
											<p>
												Thank you for your question! When the founder answers
												your query, we will notify you via email.
											</p>
										</div>
									</div>
								)}
							</CardContent>
						</Card>

						{/* Additional Info */}
						{isFounder && (
							<Card className="bg-[var(--background-primary)] border-none">
								<CardContent className="p-4">
									<div className="flex items-start gap-3">
										<div className="text-xl">💡</div>
										<div className={`text-${highlightColor}-500`}>
											<p className="text-lg font-medium mb-1">
												Tips for a great answer:
											</p>
											<ul className={`space-y-1 text-${highlightColor}-500`}>
												<li>• Be specific and actionable</li>
												<li>• Share personal experiences or examples</li>
												<li>• Provide resources or next steps</li>
												<li>• Keep it detailed but focused</li>
											</ul>
										</div>
									</div>
								</CardContent>
							</Card>
						)}
					</div>
				</motion.div>
			</div>
		</div>
	);
}
