"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import toast from "react-hot-toast";
import {
	ArrowLeft,
	Mail,
	Eye,
	MousePointer,
	Reply,
	AlertTriangle,
	Play,
	Clock,
	X,
} from "lucide-react";
import {
	getCampaignById,
	updateCampaign,
	runCampaign,
} from "@/lib/Services/campaignService.js";
import { fadeIn } from "@/lib/animations.js";
import { ScheduleCampaignPopup } from "@/components/StartupSection/Campaign/Popup/ScheduleCampaignPopup.jsx";

export default function CampaignDetailPage() {
	const { campaignId } = useParams();
	const router = useRouter();
	const [campaign, setCampaign] = useState(null);
	const [loading, setLoading] = useState(true);
	const [activeTab, setActiveTab] = useState("overview");
	const [showScheduleModal, setShowScheduleModal] = useState(false);

	useEffect(() => {
		fetchCampaignDetails();
	}, [campaignId]);

	const fetchCampaignDetails = async () => {
		try {
			setLoading(true);
			const response = await getCampaignById(campaignId);
			if (response.status === 200) {
				setCampaign(response.campaign);
			} else {
				toast.error(response.message || "Failed to fetch campaign details");
			}
		} catch (error) {
			console.error("Error fetching campaign details:", error);

			toast.error("An error occurred while fetching campaign details");
		} finally {
			setLoading(false);
		}
	};

	const handleGoBack = () => {
		router.push("/startup/campaign");
	};

	const handleSendNow = async () => {
		if (
			campaign.campaignStatus !== "draft" &&
			campaign.campaignStatus !== "scheduled"
		) {
			toast.error("Only draft or scheduled campaigns can be sent immediately");
			return;
		}

		try {
			const response = await runCampaign(campaignId);

			if (response.status === 200) {
				toast.success("Campaign is now sending");
				fetchCampaignDetails();
			} else {
				toast.error(response.message || "Failed to send campaign");
			}
		} catch (error) {
			console.error("Error sending campaign:", error);

			toast.error("An error occurred while sending the campaign");
		}
	};

	const handlePauseCampaign = async () => {
		if (
			campaign.campaignStatus !== "sending" &&
			campaign.campaignStatus !== "scheduled"
		) {
			toast.error("Only sending or scheduled campaigns can be paused");
			return;
		}

		try {
			const response = await updateCampaign(campaignId, {
				campaignStatus: "paused",
			});

			if (response.status === 200) {
				toast.success("Campaign paused successfully");
				fetchCampaignDetails();
			} else {
				toast.error(response.message || "Failed to pause campaign");
			}
		} catch (error) {
			console.error("Error pausing campaign:", error);

			toast.error("An error occurred while pausing the campaign");
		}
	};

	const handleResumeCampaign = async () => {
		if (campaign.campaignStatus !== "paused") {
			toast.error("Only paused campaigns can be resumed");
			return;
		}

		try {
			const response = await updateCampaign(campaignId, {
				campaignStatus: "sending",
			});

			if (response.status === 200) {
				toast.success("Campaign resumed successfully");
				fetchCampaignDetails();
			} else {
				toast.error(response.message || "Failed to resume campaign");
			}
		} catch (error) {
			console.error("Error resuming campaign:", error);

			toast.error("An error occurred while resuming the campaign");
		}
	};

	const handleCancelCampaign = async () => {
		if (
			campaign.campaignStatus === "completed" ||
			campaign.campaignStatus === "cancelled"
		) {
			toast.error("This campaign cannot be cancelled");
			return;
		}

		try {
			const response = await updateCampaign(campaignId, {
				campaignStatus: "cancelled",
			});

			if (response.status === 200) {
				toast.success("Campaign cancelled successfully");
				fetchCampaignDetails();
			} else {
				toast.error(response.message || "Failed to cancel campaign");
			}
		} catch (error) {
			console.error("Error cancelling campaign:", error);

			toast.error("An error occurred while cancelling the campaign");
		}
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
				className="capitalize p-2 border-none  bg-[#ff620e33] text-[#ff620e]"
			>
				{config.label}
			</Badge>
		);
	};

	const formatDate = (dateString) => {
		if (!dateString) return "N/A";
		const date = new Date(dateString);
		return date.toLocaleString();
	};

	if (loading) {
		return (
			<div className="container mx-auto p-6 animate-pulse">
				<div className="h-8 w-40 bg-muted rounded mb-6" />
				<div className="h-10 w-3/4 bg-muted rounded mb-4" />
				<div className="h-6 w-1/2 bg-muted rounded mb-8" />
				<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
					{Array.from({ length: 5 }).map((_, i) => (
						<div key={i} className="h-32 bg-muted rounded" />
					))}
				</div>
				<div className="h-8 w-64 bg-muted rounded mb-4" />
				<div className="h-64 bg-muted rounded" />
			</div>
		);
	}

	if (!campaign) {
		return (
			<div className="container mx-auto p-6 text-center">
				<h2 className="text-2xl font-bold mb-4">Campaign not found</h2>
				<Button onClick={handleGoBack}>Back to Campaigns</Button>
			</div>
		);
	}

	return (
		<motion.div
			className="m-6 rounded-xl p-6 bg-[var(--background-primary)]"
			variants={fadeIn}
			initial="hidden"
			animate="visible"
		>
			<div className="flex items-center justify-between mb-6">
				<Button
					variant="ghost"
					onClick={handleGoBack}
					className="flex items-center gap-2"
				>
					<ArrowLeft className="h-4 w-4" />
					Back to Campaigns
				</Button>
				{getStatusBadge(campaign.campaignStatus)}
			</div>

			<div className="mb-8">
				<h1 className="text-3xl font-bold mb-2">{campaign.campaignName}</h1>
				<div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
					<span>Created: {formatDate(campaign.createdAt)}</span>
					{campaign.scheduledAt && (
						<span>Scheduled: {formatDate(campaign.scheduledAt)}</span>
					)}
					{campaign.sentAt && <span>Sent: {formatDate(campaign.sentAt)}</span>}
				</div>
			</div>

			<div className="flex flex-wrap gap-3 mb-8">
				{campaign.campaignStatus === "draft" && (
					<>
						<Button
							variant="outline"
							onClick={() => setShowScheduleModal(true)}
							className="flex items-center gap-2 border-white/20 hover:bg-[var(--background-tertiary)] cursor-pointer"
						>
							<Clock className="h-4 w-4" />
							Schedule
						</Button>
						<Button
							onClick={handleSendNow}
							className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 cursor-pointer"
						>
							<Play className="h-4 w-4" />
							Send Now
						</Button>
					</>
				)}
				{campaign.campaignStatus === "scheduled" && (
					<>
						<Button
							onClick={handleSendNow}
							className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600"
						>
							<Play className="h-4 w-4" />
							Send Now
						</Button>
						<Button
							variant="outline"
							onClick={handleCancelCampaign}
							className="flex items-center gap-2"
						>
							<X className="h-4 w-4" />
							Cancel
						</Button>
					</>
				)}
				{campaign.campaignStatus === "sending" && (
					<Button
						variant="outline"
						onClick={handlePauseCampaign}
						className="flex items-center gap-2"
					>
						<X className="h-4 w-4" />
						Pause
					</Button>
				)}
				{campaign.campaignStatus === "paused" && (
					<>
						<Button
							onClick={handleResumeCampaign}
							className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600"
						>
							<Play className="h-4 w-4" />
							Resume
						</Button>
						<Button
							variant="outline"
							onClick={handleCancelCampaign}
							className="flex items-center gap-2"
						>
							<X className="h-4 w-4" />
							Cancel
						</Button>
					</>
				)}
			</div>

			<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
				<TabsList className="grid w-full grid-cols-3 gap-8 mb-8 max-w-lg">
					<TabsTrigger
						value="overview"
						className={`w-[150px] text-base py-3 cursor-pointer rounded-lg ${
							activeTab === "overview"
								? "bg-orange-500 hover:bg-orange-600"
								: "hover:bg-orange-500/20"
						}`}
					>
						Overview
					</TabsTrigger>
					<TabsTrigger
						value="recipients"
						className={`w-[150px] text-base py-3 cursor-pointer rounded-lg ${
							activeTab === "recipients"
								? "bg-orange-500 hover:bg-orange-600"
								: "hover:bg-orange-500/20"
						}`}
					>
						Recipients
					</TabsTrigger>
					<TabsTrigger
						value="content"
						className={`w-[150px] text-base py-3 cursor-pointer rounded-lg ${
							activeTab === "content"
								? "bg-orange-500 hover:bg-orange-600"
								: "hover:bg-orange-500/20"
						}`}
					>
						Email Content
					</TabsTrigger>
				</TabsList>

				<TabsContent value="overview" className="space-y-6">
					<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
						<Card className="bg-[var(--background-secondary)] border-none">
							<CardHeader className="pb-2">
								<CardTitle className="text-sm font-medium text-muted-foreground">
									Sent
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex items-center">
									<Mail className="h-5 w-5 text-blue-500 mr-2" />
									<span className="text-2xl font-bold">
										{campaign.metrics?.totalSent || 0}
									</span>
								</div>
							</CardContent>
						</Card>

						<Card className="bg-[var(--background-secondary)] border-none">
							<CardHeader className="pb-2">
								<CardTitle className="text-sm font-medium text-muted-foreground">
									Opened
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex items-center">
									<Eye className="h-5 w-5 text-green-500 mr-2" />
									<span className="text-2xl font-bold">
										{campaign.metrics?.totalOpened || 0}
									</span>
									<span className="text-sm text-muted-foreground ml-2">
										(
										{campaign.metrics?.totalSent
											? Math.round(
													(campaign.metrics.totalOpened /
														campaign.metrics.totalSent) *
														100
											  )
											: 0}
										%)
									</span>
								</div>
							</CardContent>
						</Card>

						<Card className="bg-[var(--background-secondary)] border-none">
							<CardHeader className="pb-2">
								<CardTitle className="text-sm font-medium text-muted-foreground">
									Clicked
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex items-center">
									<MousePointer className="h-5 w-5 text-amber-500 mr-2" />
									<span className="text-2xl font-bold">
										{campaign.metrics?.totalClicked || 0}
									</span>
									<span className="text-sm text-muted-foreground ml-2">
										(
										{campaign.metrics?.totalSent
											? Math.round(
													(campaign.metrics.totalClicked /
														campaign.metrics.totalSent) *
														100
											  )
											: 0}
										%)
									</span>
								</div>
							</CardContent>
						</Card>

						<Card className="bg-[var(--background-secondary)] border-none">
							<CardHeader className="pb-2">
								<CardTitle className="text-sm font-medium text-muted-foreground">
									Replied
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex items-center">
									<Reply className="h-5 w-5 text-indigo-500 mr-2" />
									<span className="text-2xl font-bold">
										{campaign.metrics?.totalReplied || 0}
									</span>
									<span className="text-sm text-muted-foreground ml-2">
										(
										{campaign.metrics?.totalSent
											? Math.round(
													(campaign.metrics.totalReplied /
														campaign.metrics.totalSent) *
														100
											  )
											: 0}
										%)
									</span>
								</div>
							</CardContent>
						</Card>

						<Card className="bg-[var(--background-secondary)] border-none">
							<CardHeader className="pb-2">
								<CardTitle className="text-sm font-medium text-muted-foreground">
									Bounced
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="flex items-center">
									<AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
									<span className="text-2xl font-bold">
										{campaign.metrics?.totalBounced || 0}
									</span>
									<span className="text-sm text-muted-foreground ml-2">
										(
										{campaign.metrics?.totalSent
											? Math.round(
													(campaign.metrics.totalBounced /
														campaign.metrics.totalSent) *
														100
											  )
											: 0}
										%)
									</span>
								</div>
							</CardContent>
						</Card>
					</div>

					<Card className="bg-[var(--background-secondary)] border-none">
						<CardHeader>
							<CardTitle>Investor Lists</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
								{campaign.investorLists?.map((list) => (
									<div
										key={list._id}
										className="border-none bg-[var(--background-primary)] rounded-lg p-4"
									>
										<h3 className="font-medium mb-1">{list.name}</h3>
										<p className="text-sm text-muted-foreground">
											{list.description || "No description"}
										</p>
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="recipients">
					<Card className="border-none">
						<CardHeader>
							<CardTitle>
								Recipients ({campaign.investors?.length || 0})
							</CardTitle>
						</CardHeader>
						<CardContent>
							<Table>
								<TableHeader>
									<TableRow className="border-b border-white/20">
										<TableHead>Recipient</TableHead>
										<TableHead>Email</TableHead>
										<TableHead>Status</TableHead>
										<TableHead>Opened</TableHead>
										<TableHead>Clicked</TableHead>
										<TableHead>Replied</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{campaign.investors?.length === 0 ? (
										<TableRow>
											<TableCell colSpan={6} className="text-center">
												No recipients found
											</TableCell>
										</TableRow>
									) : (
										campaign.investors?.map((investor) => (
											<TableRow
												key={investor.InvestorId?._id || investor._id}
												className="border-b border-white/20"
											>
												<TableCell>
													{investor.InvestorId?.firstName ||
														investor.VCId?.name ||
														"N/A"}{" "}
													{investor.InvestorId?.lastName || ""}
												</TableCell>
												<TableCell>
													{investor.InvestorId?.email ||
														investor.VCId?.email ||
														"N/A"}
												</TableCell>
												<TableCell>
													<Badge
														variant="outline"
														className="capitalize border-none bg-[#ff620e33] text-[#ff620e]"
													>
														{investor.emailStatus || "pending"}
													</Badge>
												</TableCell>
												<TableCell>
													{investor.openedAt
														? formatDate(investor.openedAt)
														: "No"}
												</TableCell>
												<TableCell>
													{investor.clickedAt
														? formatDate(investor.clickedAt)
														: "No"}
												</TableCell>
												<TableCell>
													{investor.repliedAt
														? formatDate(investor.repliedAt)
														: "No"}
												</TableCell>
											</TableRow>
										))
									)}
								</TableBody>
							</Table>
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="content">
					<Card className="border-none bg-[var(--background-secondary)]">
						<CardHeader>
							<CardTitle>Email Content</CardTitle>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="space-y-2">
								<h3 className="text-lg font-medium">Subject</h3>
								<div className="p-4 border rounded-md bg-muted/20">
									{campaign.template?.emailSubject}
								</div>
							</div>

							{campaign.cc?.length > 0 && (
								<div className="space-y-2">
									<h3 className="text-lg font-medium">CC</h3>
									<div className="flex flex-wrap gap-2">
										{campaign.cc.map((email, index) => (
											<Badge
												key={index}
												variant="secondary"
												className="border-none bg-[#ff620e33] text-[#ff620e] p-2"
											>
												{email}
											</Badge>
										))}
									</div>
								</div>
							)}

							{campaign.bcc?.length > 0 && (
								<div className="space-y-2">
									<h3 className="text-lg font-medium">BCC</h3>
									<div className="flex flex-wrap gap-2">
										{campaign.bcc.map((email, index) => (
											<Badge key={index} variant="secondary">
												{email}
											</Badge>
										))}
									</div>
								</div>
							)}

							<div className="space-y-2">
								<h3 className="text-lg font-medium">Body</h3>
								<div
									className="p-4 border rounded-md bg-white"
									dangerouslySetInnerHTML={{
										__html: campaign.template?.emailBody,
									}}
								/>
							</div>
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>

			<ScheduleCampaignPopup
				open={showScheduleModal}
				onOpenChange={setShowScheduleModal}
				campaignId={campaignId}
				onSuccess={fetchCampaignDetails}
			/>
		</motion.div>
	);
}
