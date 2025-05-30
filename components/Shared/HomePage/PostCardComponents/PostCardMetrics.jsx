"use client";

import React, { useState } from "react";
import { Line } from "recharts";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PostCardMetrics = ({ readinessUpdate, tractionUpdate }) => {
	const [expandedSection, setExpandedSection] = useState(null);
	const [selectedReadinessType, setSelectedReadinessType] = useState("all");

	const getProgressColor = (level) => {
		if (level >= 4) return "bg-green-500";
		if (level >= 2.5) return "bg-yellow-500";
		return "bg-red-500";
	};

	const getProgressColorHex = (level) => {
		if (level >= 4) return "#10b981";
		if (level >= 2.5) return "#f59e0b";
		return "#ef4444";
	};

	const handleReadinessClick = (e, type) => {
		e.preventDefault();
		e.stopPropagation();
		setExpandedSection(expandedSection === type ? null : type);
	};

	const handleTypeChange = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setSelectedReadinessType(e.target.value);
	};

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

	const renderReadinessSection = () => {
		if (!readinessUpdate) return null;

		// Check if there's any readiness data
		const hasReadinessData = ["startup", "team", "business"].some(
			(type) =>
				readinessUpdate[type] && Object.keys(readinessUpdate[type]).length > 0
		);

		if (!hasReadinessData) return null;

		const types =
			selectedReadinessType === "all"
				? ["startup", "team", "business"].filter(
						(type) => readinessUpdate[type]
				  )
				: [selectedReadinessType];

		return (
			<motion.div
				className="mb-8"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<div className="flex justify-between items-center mb-6">
					<h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
						Readiness Assessment
					</h3>
					<select
						value={selectedReadinessType}
						onChange={handleTypeChange}
						onClick={(e) => e.stopPropagation()}
						className="px-3 py-2 text-sm border border-white/20 bg-[var(--background-primary)] hover:bg-[var(--background-tertiary)] focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-md cursor-pointer"
					>
						<option
							value="all"
							className="hover:bg-[var(--background-tertiary)] cursor-pointer"
						>
							All Readiness Levels
						</option>
						{Object.keys(readinessUpdate)
							.filter((type) => type !== "type" && readinessUpdate[type])
							.map((type) => (
								<option
									key={type}
									value={type}
									className="hover:bg-[var(--background-tertiary)] cursor-pointer"
								>
									{type.charAt(0).toUpperCase() + type.slice(1)} Readiness
								</option>
							))}
					</select>
				</div>

				<div className="space-y-4">
					{types.map((type, index) => {
						const data = readinessUpdate[type];
						if (!data || !data.readinessLevel) return null;

						return (
							<motion.div
								key={type}
								className="border border-white/20 hover:bg-[var(--background-tertiary)] rounded-lg overflow-hidden"
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ duration: 0.3, delay: index * 0.1 }}
							>
								<motion.div
									className="p-6 bg-[var(--background-primary)] cursor-pointer hover:bg-[var(--background-tertiary)] transition-colors duration-200 rounded-t-lg"
									onClick={(e) => handleReadinessClick(e, type)}
									whileHover={{ scale: 1.01 }}
									whileTap={{ scale: 0.99 }}
								>
									<div className="flex justify-between items-start">
										<div className="flex-1 pr-4">
											<h4 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3">
												{type.charAt(0).toUpperCase() + type.slice(1)} Readiness
											</h4>

											<div className="mb-3">
												<div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
													<motion.div
														className={`h-full flex items-center justify-center text-white text-sm font-medium ${getProgressColor(
															data.readinessLevel
														)}`}
														initial={{ width: 0 }}
														animate={{
															width: `${(data.readinessLevel / 5) * 100}%`,
														}}
														transition={{ duration: 0.8, delay: 0.2 }}
													>
														{data.readinessLevel}/5
													</motion.div>
												</div>
											</div>

											<p className="text-gray-600 dark:text-gray-400 text-sm">
												{data.readinessDescription}
											</p>
										</div>

										<motion.div
											animate={{ rotate: expandedSection === type ? 180 : 0 }}
											transition={{ duration: 0.2 }}
										>
											<ChevronDown className="w-5 h-5 text-gray-500" />
										</motion.div>
									</div>
								</motion.div>

								<AnimatePresence>
									{expandedSection === type && (
										<motion.div
											className="border-t border-white/20 bg-[var(--background-primary)]"
											onClick={(e) => e.stopPropagation()}
											initial={{ height: 0, opacity: 0 }}
											animate={{ height: "auto", opacity: 1 }}
											exit={{ height: 0, opacity: 0 }}
											transition={{ duration: 0.3 }}
										>
											<div className="p-6 space-y-4">
												{questions[type].map(({ key, question }, qIndex) => {
													const answer = data[key];
													if (!answer) return null;

													return (
														<motion.div
															key={key}
															className="pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0 last:pb-0"
															initial={{ opacity: 0, y: 10 }}
															animate={{ opacity: 1, y: 0 }}
															transition={{
																duration: 0.2,
																delay: qIndex * 0.05,
															}}
														>
															<div className="font-medium text-gray-800 dark:text-gray-200 mb-2 text-sm">
																{question}
															</div>
															<div className="text-gray-600 dark:text-gray-400 text-sm whitespace-pre-wrap">
																{answer}
															</div>
														</motion.div>
													);
												})}
											</div>
										</motion.div>
									)}
								</AnimatePresence>
							</motion.div>
						);
					})}
				</div>
			</motion.div>
		);
	};

	const renderTractionSection = () => {
		if (!tractionUpdate?.update?.length) return null;

		// Check if there's any valid traction data
		const hasValidData = tractionUpdate.update.some(
			(u) =>
				(u.revenue !== undefined && u.revenue !== null) ||
				(u.users !== undefined && u.users !== null)
		);

		if (!hasValidData) return null;

		const chartData = tractionUpdate.update.map((u) => ({
			date: new Date(u.date).toLocaleDateString("default", {
				month: "short",
				year: "numeric",
			}),
			revenue: u.revenue || 0,
			users: u.users || 0,
		}));

		return (
			<motion.div
				className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
				onClick={(e) => e.stopPropagation()}
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2 }}
			>
				<div className="p-6 bg-white dark:bg-gray-800">
					<h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">
						Traction Metrics
					</h3>

					<div className="mb-6 h-64">
						<Line
							data={{
								labels: chartData.map((d) => d.date),
								datasets: [
									{
										label: "Revenue",
										data: chartData.map((d) => d.revenue),
										stroke: "#10b981",
										strokeWidth: 2,
										dot: { fill: "#10b981", strokeWidth: 2, r: 4 },
									},
									{
										label: "Users",
										data: chartData.map((d) => d.users),
										stroke: "#3b82f6",
										strokeWidth: 2,
										dot: { fill: "#3b82f6", strokeWidth: 2, r: 4 },
									},
								],
							}}
							margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
						/>
					</div>

					<div className="flex justify-around pt-6 border-t border-gray-200 dark:border-gray-700">
						<motion.div
							className="text-center"
							initial={{ opacity: 0, scale: 0.8 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.3, delay: 0.4 }}
						>
							<h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
								Total Users
							</h4>
							<p className="text-xl font-bold text-gray-800 dark:text-gray-200">
								{tractionUpdate.allUsers || 0}
							</p>
						</motion.div>

						<motion.div
							className="text-center"
							initial={{ opacity: 0, scale: 0.8 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.3, delay: 0.5 }}
						>
							<h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
								Latest Revenue
							</h4>
							<p className="text-xl font-bold text-gray-800 dark:text-gray-200">
								{tractionUpdate.update[tractionUpdate.update.length - 1]
									?.revenue || 0}
							</p>
						</motion.div>
					</div>
				</div>
			</motion.div>
		);
	};

	// Check if there's any valid data to show
	const hasReadinessData =
		readinessUpdate &&
		["startup", "team", "business"].some(
			(type) =>
				readinessUpdate[type] && Object.keys(readinessUpdate[type]).length > 0
		);

	const hasTractionData = tractionUpdate?.update?.length > 0;

	if (!hasReadinessData && !hasTractionData) return null;

	return (
		<motion.div
			className="max-w-4xl mx-auto space-y-8"
			onClick={(e) => e.stopPropagation()}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.6 }}
		>
			{renderReadinessSection()}
			{renderTractionSection()}
		</motion.div>
	);
};

export default PostCardMetrics;
