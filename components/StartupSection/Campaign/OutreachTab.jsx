"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from "@/components/ui/dialog";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Eye,
	Trash2,
	Copy,
	Mail,
	Play,
	Clock,
	X,
	MoreHorizontal,
} from "lucide-react";
import toast from "react-hot-toast";
import {
	deleteCampaign,
	runCampaign,
	scheduleCampaign,
} from "@/lib/Services/campaignService.js";
import { fadeIn, listRowVariants } from "@/lib/animations.js";
import { CampaignSkeleton } from "@/components/StartupSection/Campaign/Skeletons/CampaignSkeleton.jsx";
import { ScheduleCampaignPopup } from "@/components/StartupSection/Campaign/Popup/ScheduleCampaignPopup.jsx";

export function OutreachTab({
	campaigns,
	loading,
	onRefresh,
	lists,
	templates,
	setActiveTab,
}) {
	const [searchQuery, setSearchQuery] = useState("");
	const [showScheduleModal, setShowScheduleModal] = useState(false);
	const [campaignToSchedule, setCampaignToSchedule] = useState(null);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const [campaignToDelete, setCampaignToDelete] = useState(null);
	const user =
		typeof window !== "undefined"
			? JSON.parse(localStorage.getItem("loggedInUser") || "{}")
			: {};

	const filteredCampaigns = campaigns.filter((campaign) =>
		campaign.campaignName.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const handleDeleteCampaign = async () => {
		if (!campaignToDelete) return;

		try {
			const response = await deleteCampaign(campaignToDelete._id);
			if (response.status === 200) {
				toast.success("Campaign deleted successfully");
				onRefresh();
			} else {
				toast.error(response.message || "Failed to delete campaign");
			}
		} catch (error) {
			console.error("Error deleting campaign:", error);
			toast.error("An error occurred while deleting the campaign");
		} finally {
			setShowDeleteConfirm(false);
			setCampaignToDelete(null);
		}
	};

	const handleRunCampaign = async (campaignId) => {
		try {
			if (user.subscriptionType !== "Pro") {
				toast.error(
					"Subscription Required - Please subscribe to Pro plan to run campaigns"
				);
				return;
			}

			const response = await runCampaign(campaignId);
			if (response.status === 200) {
				toast.success("Campaign started successfully");
				onRefresh();
			} else {
				toast.error(response.message || "Failed to start campaign");
			}
		} catch (error) {
			console.error("Error running campaign:", error);
			toast.error("An error occurred while starting the campaign");
		}
	};

	const handleScheduleCampaign = (campaignId) => {
		if (user.subscriptionType !== "Pro") {
			toast.error(
				"Subscription Required - Please subscribe to Pro plan to schedule campaigns"
			);
			return;
		}

		setCampaignToSchedule(campaignId);
		setShowScheduleModal(true);
	};

	const handleCancelSchedule = async (campaignId) => {
		try {
			const response = await scheduleCampaign(campaignId, null);
			if (response.status === 200) {
				toast.success("Schedule cancelled successfully");
				onRefresh();
			} else {
				toast.error(response.message || "Failed to cancel schedule");
			}
		} catch (error) {
			console.error("Error cancelling schedule:", error);
			toast.error("An error occurred while cancelling the schedule");
		}
	};

	const handleDuplicateCampaign = async (campaignId) => {
		toast.success("This feature is coming soon - Duplicating campaign");
	};

	const handleCreateCampaign = () => {
		if (lists.length === 0) {
			toast.error("Please create at least one investor list first");
			setActiveTab("list");
			return;
		}

		if (templates.length === 0) {
			toast.error("Please create at least one email template first");
			setActiveTab("template");
			return;
		}

		setActiveTab("list");
	};

	const getStatusBadge = (status) => {
		const statusConfig = {
			draft: { variant: "outline", label: "Draft" },
			scheduled: { variant: "secondary", label: "Scheduled" },
			sending: { variant: "default", label: "Sending" },
			completed: { variant: "success", label: "Completed" },
			paused: { variant: "warning", label: "Paused" },
			cancelled: { variant: "destructive", label: "Cancelled" },
		};

		const config = statusConfig[status] || statusConfig.draft;

		return (
			<Badge
				variant={config.variant}
				className="capitalize border-none bg-[#ff620e33] text-[#ff620e]"
			>
				{config.label}
			</Badge>
		);
	};

	return (
		<motion.div
			className="space-y-6"
			variants={fadeIn}
			initial="hidden"
			animate="visible"
		>
			<div className="flex items-center justify-between">
				<h2 className="text-2xl font-bold">Your Email Campaigns</h2>
				<div className="flex space-x-3">
					<Input
						placeholder="Search campaigns..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="w-64"
					/>
					<Button
						onClick={handleCreateCampaign}
						disabled={loading}
						className="bg-orange-500 hover:bg-orange-600"
					>
						+ Create new campaign
					</Button>
				</div>
			</div>

			<div className="rounded-md border-none bg-card">
				<Table>
					<TableHeader>
						<TableRow className="border-b border-white/20">
							<TableHead>Status</TableHead>
							<TableHead>Email campaign name</TableHead>
							<TableHead>Emails</TableHead>
							<TableHead>Recipients</TableHead>
							<TableHead>Open rate</TableHead>
							<TableHead>Reply rate</TableHead>
							<TableHead className="text-right">Action</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{loading ? (
							<CampaignSkeleton rowCount={3} />
						) : filteredCampaigns.length === 0 ? (
							<TableRow>
								<TableCell colSpan={7} className="h-24 text-center">
									No campaigns found. Create your first campaign!
								</TableCell>
							</TableRow>
						) : (
							<AnimatePresence>
								{filteredCampaigns.map((campaign) => (
									<motion.tr
										key={campaign._id}
										className="border-b border-white/20 transition-colors hover:bg-muted/50"
										variants={listRowVariants}
										initial="hidden"
										animate="visible"
										exit="exit"
										layout
									>
										<TableCell>
											{getStatusBadge(campaign.campaignStatus)}
										</TableCell>
										<TableCell className="font-medium">
											{campaign.campaignName}
										</TableCell>
										<TableCell>
											<Mail className="h-4 w-4" />
										</TableCell>
										<TableCell>{campaign.investors?.length || 0}</TableCell>
										<TableCell>
											{campaign.metrics?.totalSent > 0
												? `${Math.round(
														(campaign.metrics.totalOpened /
															campaign.metrics.totalSent) *
															100
												  )}%`
												: "0%"}
										</TableCell>
										<TableCell>
											{campaign.metrics?.totalSent > 0
												? `${Math.round(
														(campaign.metrics.totalReplied /
															campaign.metrics.totalSent) *
															100
												  )}%`
												: "0%"}
										</TableCell>
										<TableCell className="text-right">
											<div className="flex justify-end space-x-1">
												<Button
													variant="ghost"
													size="icon"
													onClick={() =>
														(window.location.href = `/campaign/detail/${campaign._id}`)
													}
													className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 hover:text-blue-600"
												>
													<Eye className="h-4 w-4" />
												</Button>

												<DropdownMenu>
													<DropdownMenuTrigger asChild>
														<Button
															variant="ghost"
															size="icon"
															className="h-8 w-8 rounded-full"
														>
															<MoreHorizontal className="h-4 w-4" />
														</Button>
													</DropdownMenuTrigger>
													<DropdownMenuContent
														align="end"
														className="w-56 bg-[#1f1f1f] text-white"
													>
														{campaign.campaignStatus === "draft" && (
															<>
																<DropdownMenuItem
																	onClick={() =>
																		handleRunCampaign(campaign._id)
																	}
																>
																	<Play className="h-4 w-4 mr-2" />
																	Run Now
																</DropdownMenuItem>
																<DropdownMenuItem
																	onClick={() =>
																		handleScheduleCampaign(campaign._id)
																	}
																>
																	<Clock className="h-4 w-4 mr-2" />
																	Schedule
																</DropdownMenuItem>
															</>
														)}

														{campaign.campaignStatus === "scheduled" && (
															<>
																<DropdownMenuItem
																	onClick={() =>
																		handleCancelSchedule(campaign._id)
																	}
																>
																	<X className="h-4 w-4 mr-2" />
																	Cancel Schedule
																</DropdownMenuItem>
																<DropdownMenuItem
																	onClick={() =>
																		handleRunCampaign(campaign._id)
																	}
																>
																	<Play className="h-4 w-4 mr-2" />
																	Run Now
																</DropdownMenuItem>
															</>
														)}

														<DropdownMenuItem
															onClick={() =>
																handleDuplicateCampaign(campaign._id)
															}
														>
															<Copy className="h-4 w-4 mr-2" />
															Duplicate
														</DropdownMenuItem>

														<DropdownMenuItem
															onClick={() => {
																setCampaignToDelete(campaign);
																setShowDeleteConfirm(true);
															}}
															className="text-red-500 focus:text-red-500"
														>
															<Trash2 className="h-4 w-4 mr-2" />
															Delete
														</DropdownMenuItem>
													</DropdownMenuContent>
												</DropdownMenu>
											</div>
										</TableCell>
									</motion.tr>
								))}
							</AnimatePresence>
						)}
					</TableBody>
				</Table>
			</div>

			<ScheduleCampaignPopup
				open={showScheduleModal}
				onOpenChange={setShowScheduleModal}
				campaignId={campaignToSchedule}
				onSuccess={onRefresh}
			/>

			<Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
				<DialogContent className="bg-[var(--background-primary)] border-none">
					<DialogHeader>
						<DialogTitle>Confirm Delete</DialogTitle>
						<DialogDescription>
							Are you sure you want to delete the campaign "
							{campaignToDelete?.campaignName}"? <br /> This action cannot be
							undone.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button
							variant="outline"
							onClick={() => setShowDeleteConfirm(false)}
							className="border-white/20 hover:bg-[var(--background-tertiary)] cursor-pointer"
						>
							Cancel
						</Button>
						<Button
							variant="destructive"
							onClick={handleDeleteCampaign}
							className="border-white/20 hover:bg-red-600 cursor-pointer"
						>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</motion.div>
	);
}
