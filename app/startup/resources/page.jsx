"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Loader2, Plus, Trash2, X } from "lucide-react";

import FoxBg from "../../../public/Images/Resources/hustler.png";
import gtm from "../../../public/Images/Resources/Picture1.png";
import financial from "../../../public/Images/Resources/Picture2.png";
import sales from "../../../public/Images/Resources/Picture3.png";
import pitch from "../../../public/Images/Resources/Picture4.png";
const logoPlaceholders = [gtm, financial, sales, pitch];

const ResourcesNew = () => {
	const [resources, setResources] = useState([]);
	const [showCreateForm, setShowCreateForm] = useState(false);
	const [selectedResource, setSelectedResource] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		logoType: "gtm",
		files: [],
	});
	const [isCreating, setIsCreating] = useState(false);

	const isAdmin = true;

	useEffect(() => {
		fetchResources();
	}, []);

	const fetchResources = async () => {
		setIsLoading(true);
		try {
			// Mocked data for demo
			const mockResources = [
				{
					_id: "1",
					title: "Go-to-Market Strategy",
					description:
						"Complete GTM strategy templates and guides for startups.",
					logoType: "gtm",
					files: [
						{ name: "GTM Framework", url: "#", extension: "application/pdf" },
						{
							name: "Market Analysis Template",
							url: "#",
							extension: "application/xlsx",
						},
					],
				},
				{
					_id: "2",
					title: "Sales Playbook",
					description: "Sales strategies and scripts for B2B and B2C startups.",
					logoType: "sales",
					files: [
						{ name: "Sales Scripts", url: "#", extension: "application/docx" },
						{
							name: "Cold Email Templates",
							url: "#",
							extension: "application/pdf",
						},
					],
				},
				{
					_id: "3",
					title: "Pitch Deck Playbook",
					description: "Winning pitch deck templates and presentation guides.",
					logoType: "pitch",
					files: [
						{
							name: "Pitch Deck Template",
							url: "#",
							extension: "application/pptx",
						},
						{ name: "Investor FAQ", url: "#", extension: "application/pdf" },
					],
				},
				{
					_id: "4",
					title: "Financial Modeling",
					description: "Financial models and projections for fundraising.",
					logoType: "financial",
					files: [
						{
							name: "Financial Model Template",
							url: "#",
							extension: "application/xlsx",
						},
						{ name: "Cap Table", url: "#", extension: "application/xlsx" },
					],
				},
			];

			// In real implementation, you would fetch from API:
			// const response = await fetch("/api/resources");
			// const data = await response.json();
			setResources(mockResources);
		} catch (error) {
			console.error("Error fetching resources:", error);
		} finally {
			setIsLoading(false);
		}
	};

	const handleCreateResource = async (e) => {
		e.preventDefault();
		setIsCreating(true);

		// In a real implementation, you would submit to API
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));

			// Add the new resource to the list (simulating success)
			const newResource = {
				_id: Date.now().toString(),
				...formData,
				files: formData.files.map((file, index) => ({
					name: file.name || `File ${index + 1}`,
					url: "#", // Would be a real URL in production
					extension: file.file.type,
				})),
			};
			console.log("Submitting resource data:", newResource);

			setResources((prev) => [...prev, newResource]);
			setShowCreateForm(false);
			setFormData({ title: "", description: "", logoType: "gtm", files: [] });
		} catch (error) {
			console.error("Error creating resource:", error);
		} finally {
			setIsCreating(false);
		}
	};

	// const handleDeleteResource = async (resourceId) => {
	// 	// In a real implementation, you would call API
	// 	try {
	// 		// Simulate API call
	// 		await new Promise((resolve) => setTimeout(resolve, 500));
	// 		setResources((prev) =>
	// 			prev.filter((resource) => resource._id !== resourceId)
	// 		);
	// 	} catch (error) {
	// 		console.error("Error deleting resource:", error);
	// 	}
	// };

	// Function to organize resources into rows of 4
	// const organizeResources = (resources) => {
	// 	const rows = [];
	// 	for (let i = 0; i < resources.length; i += 4) {
	// 		rows.push(resources.slice(i, i + 4));
	// 	}
	// 	return rows;
	// };

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				type: "spring",
				stiffness: 100,
			},
		},
	};

	return (
		<div className="w-full h-full p-4 font-outfit mt-20">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="relative flex flex-col items-center justify-center rounded-3xl border border-white/20 bg-black/10 backdrop-blur-sm"
			>
				{isAdmin && (
					<Button
						onClick={() => setShowCreateForm(true)}
						className="absolute top-5 right-5 md:m-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white/70 hover:text-white/90 z-10"
						variant="outline"
					>
						Create Resource
					</Button>
				)}

				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, delay: 0.2 }}
					className="w-full flex flex-col justify-center items-center border-b border-white/10"
				>
					<div className="flex flex-col justify-center items-center gap-5 p-4">
						{/* Logo/Hero Image */}
						<motion.img
							src={FoxBg.src}
							alt="Hustlers Club Logo"
							className="w-4/5 md:w-3/5 lg:w-1/2 object-contain mt-4 rounded-2xl"
							initial={{ scale: 0.8, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.3 }}
						/>

						<motion.p
							className="text-3xl md:text-4xl font-semibold text-center max-w-3xl px-5"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.5 }}
						>
							Welcome to the
							<span className="bg-gradient-to-r from-orange-500 to-white bg-clip-text text-transparent">
								{" "}
								Hustlers Club
							</span>
						</motion.p>

						<motion.p
							className="text-lg md:text-xl text-center max-w-3xl px-5 text-white/90"
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							transition={{ delay: 0.7 }}
						>
							Hustlers Club gives you all the tools and support you need to take
							your startup to the next level.
						</motion.p>

						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.9 }}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							<Button
								className="mb-10 px-6 py-6 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white font-semibold border-none shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
								asChild
							>
								<Link
									href="https://thecapitalhub.in/community/67ad82dc0b6cb3c0a471cb4d"
									target="_blank"
									rel="noopener noreferrer"
								>
									Join Hustlers Club Founders Community
								</Link>
							</Button>
						</motion.div>
					</div>
				</motion.div>

				<div className="w-full p-4">
					<motion.h2
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 1.0 }}
						className="text-3xl font-medium text-center mb-6 mt-2"
					>
						Access Now
					</motion.h2>

					{isLoading ? (
						<div className="flex justify-center items-center h-60">
							<Loader2 className="h-10 w-10 animate-spin text-orange-500" />
						</div>
					) : (
						<motion.div
							variants={containerVariants}
							initial="hidden"
							animate="visible"
							className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
						>
							{resources.map((resource) => (
								<Card
									key={resource._id}
									variants={itemVariants}
									onClick={() => setSelectedResource(resource)}
									className="cursor-pointer bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-gray-700/50 hover:border-gray-600/80 text-white rounded-2xl overflow-hidden relative min-h-[150px]"
								>
									<CardHeader className="flex flex-row justify-between items-start p-6">
										<Image
											src={gtm.src}
											alt={resource.title}
											className="w-10 h-10 object-contain rounded-xl"
											width={100}
											height={100}
										/>

										{isAdmin && (
											<Button
												variant="destructive"
												size="icon"
												className="h-8 w-8 rounded-full bg-red-500/80 hover:bg-red-600"
												onClick={(e) => {
													e.stopPropagation();
													console.log("Delete resource:", resource._id);
												}}
											>
												<Trash2 className="h-4 w-4" />
											</Button>
										)}
									</CardHeader>
									<CardContent>
										<h3 className="text-xl font-medium tracking-tight">
											{resource.title}
										</h3>
									</CardContent>
								</Card>
							))}
						</motion.div>
					)}
				</div>
			</motion.div>

			{/* Create Resource Dialog */}
			<Dialog open={showCreateForm} onOpenChange={setShowCreateForm}>
				<DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-gray-900/95 to-gray-800/95 border border-gray-700 text-white h-[90dvh] overflow-y-scroll">
					<DialogHeader>
						<DialogTitle className="text-xl font-medium text-white/90">
							Create New Resource
						</DialogTitle>
						<DialogDescription className="text-white/70">
							Add a new resource to the Hustlers Club collection.
						</DialogDescription>
					</DialogHeader>

					<form onSubmit={handleCreateResource} className="space-y-6">
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-white/80 mb-1">
									Title
								</label>
								<Input
									type="text"
									value={formData.title}
									onChange={(e) =>
										setFormData({ ...formData, title: e.target.value })
									}
									required
									className="bg-gray-800/50 border-gray-700 text-white focus:border-orange-500"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-white/80 mb-1">
									Description
								</label>
								<Textarea
									value={formData.description}
									onChange={(e) =>
										setFormData({ ...formData, description: e.target.value })
									}
									required
									className="bg-gray-800/50 border-gray-700 text-white focus:border-orange-500 min-h-[100px]"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-white/80 mb-1">
									Logo Type
								</label>
								<Select
									value={formData.logoType}
									onValueChange={(value) =>
										setFormData({ ...formData, logoType: value })
									}
								>
									<SelectTrigger className="bg-gray-800/50 border-gray-700 text-white">
										<SelectValue placeholder="Select logo type" />
									</SelectTrigger>
									<SelectContent className="bg-gray-800 border-gray-700 text-white">
										<SelectItem value="gtm">GTM Strategy</SelectItem>
										<SelectItem value="sales">Sales & Marketing</SelectItem>
										<SelectItem value="pitch">Pitch Deck</SelectItem>
										<SelectItem value="financial">
											Financial Modeling
										</SelectItem>
									</SelectContent>
								</Select>
							</div>

							<div className="space-y-2">
								<label className="block text-sm font-medium text-white/80">
									Upload Files
								</label>
								<div className="flex items-center gap-2">
									<Input
										type="file"
										id="file-upload"
										className="hidden"
										onChange={(e) => {
											const files = Array.from(e.target.files).map((file) => ({
												file,
												name: "",
											}));
											setFormData((prev) => ({
												...prev,
												files: [...prev.files, ...files],
											}));
											e.target.value = "";
										}}
									/>
									<Button
										type="button"
										variant="outline"
										className="bg-blue-600 hover:bg-blue-700 text-white border-none"
										onClick={() => {
											document.getElementById("file-upload").click();
										}}
									>
										<Plus className="h-4 w-4 mr-2" /> Add File
									</Button>
								</div>

								{formData.files.length > 0 && (
									<div className="mt-4 p-4 bg-gray-800/40 rounded-lg border border-gray-700">
										<h4 className="text-white/90 font-medium mb-3">
											Selected Files ({formData.files.length})
										</h4>
										<ul className="space-y-2">
											{formData.files.map((fileObj, index) => (
												<motion.li
													key={index}
													initial={{ opacity: 0, y: 10 }}
													animate={{ opacity: 1, y: 0 }}
													className="flex justify-between items-center p-3 bg-gray-800/60 rounded-md border border-gray-700"
												>
													<div className="flex items-center gap-3 flex-1">
														<span className="text-lg">📄</span>
														<div className="flex items-center gap-2 flex-1">
															<Input
																type="text"
																placeholder={`File ${index + 1}`}
																value={fileObj.name}
																onChange={(e) => {
																	setFormData((prev) => ({
																		...prev,
																		files: prev.files.map((f, i) =>
																			i === index
																				? { ...f, name: e.target.value }
																				: f
																		),
																	}));
																}}
																className="bg-gray-800/50 border-gray-700 text-white h-8"
															/>
															<span className="text-xs text-white/70">
																{(fileObj.file.size / (1024 * 1024)).toFixed(2)}{" "}
																MB
															</span>
														</div>
													</div>
													<Button
														type="button"
														variant="ghost"
														size="icon"
														className="h-8 w-8 text-red-500 hover:text-red-400 hover:bg-gray-800"
														onClick={() => {
															setFormData((prev) => ({
																...prev,
																files: prev.files.filter((_, i) => i !== index),
															}));
														}}
													>
														<X className="h-4 w-4" />
													</Button>
												</motion.li>
											))}
										</ul>
									</div>
								)}
							</div>
						</div>

						<Button
							type="submit"
							className="w-full bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 text-white"
							disabled={isCreating}
						>
							{isCreating ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Creating...
								</>
							) : (
								"Create Resource"
							)}
						</Button>
					</form>
				</DialogContent>
			</Dialog>

			{/* Resource Details Dialog */}
			<Dialog
				open={!!selectedResource}
				onOpenChange={() => setSelectedResource(null)}
			>
				{selectedResource && (
					<DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-gray-900/95 to-gray-800/95 border border-gray-700 text-white">
						<DialogHeader>
							<DialogTitle className="text-xl font-medium text-white/90">
								{selectedResource.title}
							</DialogTitle>
						</DialogHeader>

						<div className="space-y-4 mt-2">
							{/* <div className="flex items-center">
								<Image
									src={logoPlaceholders[selectedResource.logoType.src]}
									alt={selectedResource.logoType}
									className="w-14 h-14 object-contain rounded-xl"
									width={100}
									height={100}
								/>
							</div> */}

							<p className="text-white/80 leading-relaxed">
								{selectedResource.description || "No description available"}
							</p>

							<div className="mt-6">
								<h3 className="text-lg font-medium text-white/90 mb-3">
									Resource Files
								</h3>
								<div className="space-y-2">
									{selectedResource.files &&
										selectedResource.files.map((file, index) => {
											const friendlyExtension = file.extension
												.split("/")
												.pop()
												.toUpperCase();
											return (
												<motion.a
													key={index}
													href={file.url}
													target="_blank"
													rel="noopener noreferrer"
													className="flex justify-between items-center p-3 bg-white/10 hover:bg-white/15 rounded-lg text-orange-400 hover:text-orange-300 transition-colors"
													whileHover={{ scale: 1.01 }}
													whileTap={{ scale: 0.99 }}
												>
													<span>{file.name}</span>
													<span className="text-xs text-white/70 px-2 py-1 bg-white/5 rounded">
														{friendlyExtension}
													</span>
												</motion.a>
											);
										})}
								</div>
							</div>
						</div>
					</DialogContent>
				)}
			</Dialog>
		</div>
	);
};

export default ResourcesNew;
