import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "react-hot-toast";
import {
	CheckCircle,
	AlertCircle,
	XCircle,
	TrendingUp,
	Users,
	Building,
} from "lucide-react";

const ReadinessAssessment = ({ startupId, setShowUpdateBanner }) => {
	const [readinessData, setReadinessData] = useState(null);
	const [activeCategory, setActiveCategory] = useState("startup");
	const [isLoading, setIsLoading] = useState(false);

	const questions = {
		startup: [
			{
				key: "clearProblemStatement",
				question: "Do you have a clear and validated problem statement?",
			},
			{
				key: "minimumViableProduct",
				question: "Have you developed a Minimum Viable Product (MVP)?",
			},
			{
				key: "definedTargetMarket",
				question: "Do you have a defined target market and user persona?",
			},
			{
				key: "marketResearchValidation",
				question: "Have you conducted market research and validation?",
			},
			{
				key: "clearRevenueModel",
				question: "Do you have a clear revenue model?",
			},
		],
		team: [
			{
				key: "completeFoundingTeam",
				question:
					"Do you have a complete founding team with complementary skills?",
			},
			{
				key: "relevantIndustryExperience",
				question: "Does your team have relevant industry experience?",
			},
			{
				key: "definedRolesResponsibilities",
				question: "Do you have defined roles and responsibilities?",
			},
			{
				key: "advisorsAndMentors",
				question: "Do you have advisors or mentors?",
			},
			{
				key: "hiringAndScalingPlan",
				question: "Do you have a hiring and scaling plan?",
			},
		],
		business: [
			{
				key: "detailedBusinessPlan",
				question: "Do you have a detailed business plan?",
			},
			{
				key: "keyMetricsForSuccess",
				question: "Have you identified key metrics for success?",
			},
			{
				key: "financialProjections",
				question: "Do you have financial projections for the next 2-3 years?",
			},
			{
				key: "keyPartnershipsResources",
				question: "Have you identified key partnerships and resources?",
			},
			{
				key: "clearCompetitiveAdvantage",
				question: "Do you have a clear competitive advantage?",
			},
		],
	};

	const categoryIcons = {
		startup: TrendingUp,
		team: Users,
		business: Building,
	};

	// Mock API functions - replace with your actual API calls
	const getReadinessStatus = async (startupId) => {
		// Replace with your actual API call
		return {
			data: {
				data: {
					startup: {
						clearProblemStatement: "Yes",
						minimumViableProduct: "Yes",
						definedTargetMarket: "Yes",
						marketResearchValidation: "Yes",
						clearRevenueModel: "Yes",
						readinessLevel: 5,
						readinessDescription:
							"Excellent readiness level. Well prepared for growth and scaling.",
						readinessDate: "2025-05-30T05:51:24.034Z",
					},
					team: {
						completeFoundingTeam: "Yes",
						relevantIndustryExperience: "Yes",
						definedRolesResponsibilities: "Yes",
						advisorsAndMentors: "Yes",
						hiringAndScalingPlan: "Yes",
						readinessLevel: 5,
						readinessDescription:
							"Excellent readiness level. Well prepared for growth and scaling.",
						readinessDate: "2025-05-30T05:45:09.709Z",
					},
					business: {
						detailedBusinessPlan: "Yes",
						keyMetricsForSuccess: "Yes",
						financialProjections: "Yes",
						keyPartnershipsResources: "Yes",
						clearCompetitiveAdvantage: "Yes",
						readinessLevel: 5,
						readinessDescription:
							"Excellent readiness level. Well prepared for growth and scaling.",
						readinessDate: "2025-05-30T05:45:54.790Z",
					},
				},
			},
		};
	};

	const updateReadinessAnswers = async (startupId, data) => {
		// Replace with your actual API call
		return Promise.resolve();
	};

	useEffect(() => {
		fetchReadinessData();
	}, [startupId]);

	const fetchReadinessData = async () => {
		try {
			setIsLoading(true);
			const response = await getReadinessStatus(startupId);
			setReadinessData(response.data.data);
		} catch (error) {
			console.error("Error fetching readiness data:", error);
			toast.error("Failed to fetch readiness data");
		} finally {
			setIsLoading(false);
		}
	};

	const handleAnswerChange = (category, key, value) => {
		setReadinessData((prev) => ({
			...prev,
			[category]: {
				...prev[category],
				[key]: value,
			},
		}));
	};

	const handleSubmit = async (category) => {
		try {
			setIsLoading(true);
			const categoryData = { ...readinessData[category] };
			delete categoryData.readinessLevel;
			delete categoryData.readinessDescription;
			delete categoryData.readinessDate;

			await updateReadinessAnswers(startupId, {
				category,
				answers: categoryData,
			});

			toast.success(
				`${
					category.charAt(0).toUpperCase() + category.slice(1)
				} readiness updated successfully`
			);

			// After successful update, fetch the latest data and show the banner
			const response = await getReadinessStatus(startupId);
			const updatedData = response.data.data;
			setReadinessData(updatedData);

			// Show update banner with readiness data
			if (setShowUpdateBanner) {
				setShowUpdateBanner({
					show: true,
					readinessData: updatedData,
				});
			}
		} catch (error) {
			console.error("Error updating readiness:", error);
			toast.error("Failed to update readiness");
		} finally {
			setIsLoading(false);
		}
	};

	const getReadinessColor = (level) => {
		if (level >= 4) return "text-green-600";
		if (level >= 3) return "text-yellow-600";
		if (level >= 2) return "text-orange-600";
		return "text-red-600";
	};

	const getReadinessIcon = (level) => {
		if (level >= 4) return CheckCircle;
		if (level >= 2) return AlertCircle;
		return XCircle;
	};

	const getProgressColor = (level) => {
		if (level >= 4) return "bg-green-500";
		if (level >= 3) return "bg-yellow-500";
		if (level >= 2) return "bg-orange-500";
		return "bg-red-500";
	};

	if (isLoading && !readinessData) {
		return (
			<Card className="w-full max-w-4xl mx-auto">
				<CardContent className="p-8">
					<div className="flex items-center justify-center space-x-2">
						<div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
						<span>Loading readiness data...</span>
					</div>
				</CardContent>
			</Card>
		);
	}

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className="w-full"
		>
			<Card className="w-full border-none bg-[var(--background-primary)]">
				<CardHeader>
					<CardTitle className="text-2xl font-bold flex items-center gap-2">
						<TrendingUp className="h-6 w-6 text-blue-600" />
						Startup Readiness Assessment
					</CardTitle>
					<CardDescription>
						Evaluate your startup's readiness across different dimensions
					</CardDescription>
				</CardHeader>

				<CardContent>
					<Tabs
						value={activeCategory}
						onValueChange={setActiveCategory}
						className="w-full"
					>
						<TabsList className="grid w-full max-w-md grid-cols-3 gap-5 mb-6">
							{Object.keys(questions).map((category) => {
								const Icon = categoryIcons[category];
								const level = readinessData?.[category]?.readinessLevel || 0;
								return (
									<TabsTrigger
										key={category}
										value={category}
										className="flex items-center gap-2 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] data-[state=active]:bg-orange-700 cursor-pointer"
									>
										<Icon className="h-4 w-4" />
										<span className="capitalize">{category}</span>
										<Badge
											variant="secondary"
											className={`ml-2 ${getReadinessColor(level)}`}
										>
											{level}/5
										</Badge>
									</TabsTrigger>
								);
							})}
						</TabsList>

						<AnimatePresence mode="wait">
							{Object.keys(questions).map((category) => (
								<TabsContent key={category} value={category}>
									<motion.div
										initial={{ opacity: 0, x: 20 }}
										animate={{ opacity: 1, x: 0 }}
										exit={{ opacity: 0, x: -20 }}
										transition={{ duration: 0.3 }}
									>
										{readinessData && (
											<>
												{/* Progress Summary */}
												<Card className="mb-6 bg-[var(--background-tertiary)] border-none text-white">
													<CardContent className="p-6">
														<div className="flex items-center justify-between mb-4">
															<div className="flex items-center gap-3">
																<div
																	className={`p-2 rounded-full bg-white shadow-sm ${getReadinessColor(
																		readinessData[category].readinessLevel
																	)}`}
																>
																	{React.createElement(
																		getReadinessIcon(
																			readinessData[category].readinessLevel
																		),
																		{
																			className: "h-6 w-6",
																		}
																	)}
																</div>
																<div>
																	<h3 className="text-white font-semibold text-lg capitalize">
																		{category} Readiness
																	</h3>
																	<p className="text-sm text-white">
																		Level{" "}
																		{readinessData[category].readinessLevel} of
																		5
																	</p>
																</div>
															</div>
															<Badge
																className={`px-3 py-1 text-sm font-medium ${
																	readinessData[category].readinessLevel >= 4
																		? "bg-green-100 text-green-800 border-green-200"
																		: readinessData[category].readinessLevel >=
																		  3
																		? "bg-yellow-100 text-yellow-800 border-yellow-200"
																		: "bg-red-100 text-red-800 border-red-200"
																}`}
															>
																{readinessData[category].readinessLevel >= 4
																	? "Excellent"
																	: readinessData[category].readinessLevel >= 3
																	? "Good"
																	: readinessData[category].readinessLevel >= 2
																	? "Fair"
																	: "Needs Work"}
															</Badge>
														</div>

														<div className="space-y-2">
															<div className="flex justify-between text-sm">
																<span className="font-semibold text-white">Progress</span>
																<span>
																	{Math.round(
																		(readinessData[category].readinessLevel /
																			5) *
																			100
																	)}
																	%
																</span>
															</div>
															<div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
																<motion.div
																	className={`h-full rounded-full ${getProgressColor(
																		readinessData[category].readinessLevel
																	)}`}
																	initial={{ width: 0 }}
																	animate={{
																		width: `${
																			(readinessData[category].readinessLevel /
																				5) *
																			100
																		}%`,
																	}}
																	transition={{ duration: 1, ease: "easeOut" }}
																/>
															</div>
														</div>

														<p className="mt-4 text-sm text-white bg-[var(--background-secondary)] p-3 rounded-lg border-l-4 border-orange-400">
															{readinessData[category].readinessDescription}
														</p>
													</CardContent>
												</Card>

												{/* Questions Section */}
												<div className="space-y-4">
													{questions[category].map(
														({ key, question }, index) => (
															<motion.div
																key={key}
																initial={{ opacity: 0, y: 10 }}
																animate={{ opacity: 1, y: 0 }}
																transition={{
																	duration: 0.3,
																	delay: index * 0.1,
																}}
															>
																<Card className="bg-[var(--background-tertiary)] border-none hover:shadow-md transition-shadow duration-200">
																	<CardContent className="p-6">
																		<label className="block text-sm font-medium text-white mb-3">
																			{question}
																		</label>
																		<Textarea
																			value={readinessData[category][key] || ""}
																			onChange={(e) =>
																				handleAnswerChange(
																					category,
																					key,
																					e.target.value
																				)
																			}
																			placeholder="Enter your answer..."
																			className="min-h-[100px] resize-none border-white/20 bg-[var(--background-secondary)] focus:ring-1 focus:ring-orange-500 focus:border-transparent"
																		/>
																	</CardContent>
																</Card>
															</motion.div>
														)
													)}

													<motion.div
														initial={{ opacity: 0 }}
														animate={{ opacity: 1 }}
														transition={{ duration: 0.3, delay: 0.5 }}
														className="pt-4 flex justify-center"
													>
														<Button
															onClick={() => handleSubmit(category)}
															disabled={isLoading}
															className="w-fit bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
														>
															{isLoading ? (
																<div className="flex items-center gap-2">
																	<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
																	Updating...
																</div>
															) : (
																`Update ${
																	category.charAt(0).toUpperCase() +
																	category.slice(1)
																} Readiness`
															)}
														</Button>
													</motion.div>
												</div>
											</>
										)}
									</motion.div>
								</TabsContent>
							))}
						</AnimatePresence>
					</Tabs>
				</CardContent>
			</Card>
		</motion.div>
	);
};

export default ReadinessAssessment;
