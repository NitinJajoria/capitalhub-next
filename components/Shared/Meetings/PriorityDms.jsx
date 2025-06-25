"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { MessageSquare, User, Star, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Dummy data
const dummyQuestions = [
	{
		id: "1",
		question:
			"How do you approach product-market fit validation for B2B SaaS products?",
		isAnswered: true,
		askerName: "John Doe",
		askerAvatar: "/placeholder.svg?height=40&width=40",
		askerRating: 4.8,
		type: "my-question",
	},
	{
		id: "2",
		question:
			"What are the key metrics you track for customer acquisition in early-stage startups?",
		isAnswered: false,
		askerName: "Jane Smith",
		askerAvatar: "/placeholder.svg?height=40&width=40",
		askerRating: 4.5,
		type: "received",
	},
	{
		id: "3",
		question:
			"Can you share insights on building a remote-first engineering culture?",
		isAnswered: true,
		askerName: "Mike Johnson",
		askerAvatar: "/placeholder.svg?height=40&width=40",
		askerRating: 4.9,
		type: "received",
	},
];

export default function PriorityDMsPage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const router = useRouter();
	const [questions, setQuestions] = useState([]);
	const [loading, setLoading] = useState(true);
	const [activeTab, setActiveTab] = useState("my-questions");

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setQuestions(dummyQuestions);
			setLoading(false);
		}, 1000);
	}, []);

	const getFilteredQuestions = () => {
		switch (activeTab) {
			case "my-questions":
				return questions.filter((q) => q.type === "my-question");
			case "unanswered":
				return questions.filter((q) => q.type === "received" && !q.isAnswered);
			case "answered":
				return questions.filter((q) => q.type === "received" && q.isAnswered);
			default:
				return [];
		}
	};

	const truncateText = (text, maxLength = 100) => {
		return text.length > maxLength
			? text.substring(0, maxLength) + "..."
			: text;
	};

	const handleQuestionClick = (question) => {
		if (question.type === "my-question") {
			router.push(
				`/${currentSection}/priority-dms/user/question/${question.id}`
			);
		} else {
			router.push(
				`/${currentSection}/priority-dms/founder/question/${question.id}`
			);
		}
	};

	if (loading) {
		return (
			<div>
				<LoadingSpinner />
			</div>
		);
	}

	return (
		<div className="h-[calc(100vh-65px)] p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="h-full space-y-6 bg-[var(--background-primary)] rounded-lg p-6"
			>
				<h1 className="text-3xl font-bold">Priority DMs</h1>

				<Tabs value={activeTab} onValueChange={setActiveTab}>
					<TabsList className="bg-[var(--background-secondary)] rounded-lg border border-white/20 space-x-2">
						<TabsTrigger
							value="my-questions"
							className={
								activeTab === "my-questions"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`
									: `hover:bg-${highlightColor}-500/20 cursor-pointer`
							}
						>
							My Questions
						</TabsTrigger>
						<TabsTrigger
							value="unanswered"
							className={
								activeTab === "unanswered"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`
									: `hover:bg-${highlightColor}-500/20 cursor-pointer`
							}
						>
							Unanswered
						</TabsTrigger>
						<TabsTrigger
							value="answered"
							className={
								activeTab === "answered"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`
									: `hover:bg-${highlightColor}-500/20 cursor-pointer`
							}
						>
							Answered
						</TabsTrigger>
					</TabsList>

					<TabsContent value={activeTab} className="mt-6">
						{getFilteredQuestions().length === 0 ? (
							<div className="text-center py-12">
								<MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
								<p className="text-muted-foreground">
									No questions found in this category.
								</p>
							</div>
						) : (
							<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
								{getFilteredQuestions().map((question, index) => (
									<motion.div
										key={question.id}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: index * 0.1 }}
										whileHover={{ scale: 1.02 }}
										className="cursor-pointer"
										onClick={() => handleQuestionClick(question)}
									>
										<Card className="bg-[var(--background-secondary)] border-white/20">
											<CardHeader>
												<div className="flex items-start justify-between">
													<div className="flex items-center gap-3">
														<Avatar>
															<AvatarImage
																src={question.askerAvatar || "/placeholder.svg"}
															/>
															<AvatarFallback>
																<User className="h-4 w-4" />
															</AvatarFallback>
														</Avatar>
														<div>
															<CardTitle className="text-base">
																{question.askerName}
															</CardTitle>
															<div className="flex items-center gap-1 text-sm text-muted-foreground">
																<Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
																{question.askerRating}/5
															</div>
														</div>
													</div>
													<Badge
														variant={
															question.isAnswered ? "default" : "secondary"
														}
														className="bg-[var(--background-tertiary)] border-none"
													>
														{question.isAnswered ? (
															<CheckCircle className="h-3 w-3 mr-1" />
														) : (
															<Clock className="h-3 w-3 mr-1" />
														)}
														{question.isAnswered ? "Answered" : "Pending"}
													</Badge>
												</div>
											</CardHeader>

											<CardContent>
												<p className="text-sm mb-3">
													{truncateText(question.question)}
												</p>
												<p className="text-xs text-muted-foreground">
													{question.isAnswered
														? activeTab === "my-questions"
															? "The founder has answered your question. Click to view the response."
															: "You have answered this question."
														: activeTab === "my-questions"
														? "Thank you for your question! You'll be notified when it's answered."
														: "Click to answer this question."}
												</p>
											</CardContent>
										</Card>
									</motion.div>
								))}
							</div>
						)}
					</TabsContent>
				</Tabs>
			</motion.div>
		</div>
	);
}
