"use client";

import { useState, useRef } from "react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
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
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import {
	Link,
	Send,
	Copy,
	Share2,
	Plus,
	MessageSquare,
	Bell,
	Loader2,
	AlertCircle,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import toast from "react-hot-toast";
import OneLinkShareDialog from "@/components/StartupSection/Company/onelink/OneLinkShareDialog.jsx";
import OneLinkRequestsDialog from "@/components/StartupSection/Company/onelink/OneLinkRequestsDialog.jsx";
import CompanyUpdateCard from "@/components/StartupSection/Company/onelink/CompanyUpdateCard.jsx";
import PreviousMessagesDialog from "@/components/StartupSection/Company/onelink/PreviousMessagesDialog.jsx";
import TractionUpdate from "@/components/StartupSection/Company/onelink/TractionUpdate.jsx";
import ReadinessAssessment from "@/components/StartupSection/Company/onelink/ReadinessAssessment.jsx";

// RTK Query imports
import {
	useGetOneLinkDetailsQuery,
	useUpdateIntroMessageMutation,
	useGetOneLinkRequestQuery,
	useCreateSecretKeyMutation,
	useUpdateSecretKeyMutation,
} from "@/redux/api/startupApi.js";

const months = [
	{ value: "1", label: "January" },
	{ value: "2", label: "February" },
	{ value: "3", label: "March" },
	{ value: "4", label: "April" },
	{ value: "5", label: "May" },
	{ value: "6", label: "June" },
	{ value: "7", label: "July" },
	{ value: "8", label: "August" },
	{ value: "9", label: "September" },
	{ value: "10", label: "October" },
	{ value: "11", label: "November" },
	{ value: "12", label: "December" },
];

export default function OnelinkProfileTab() {
	const [newMessage, setNewMessage] = useState("");
	const [selectedMonth, setSelectedMonth] = useState("all");
	const [showShareDialog, setShowShareDialog] = useState(false);
	const [showRequestsDialog, setShowRequestsDialog] = useState(false);
	const [showPreviousMessages, setShowPreviousMessages] = useState(false);
	const [showCreatePostDialog, setShowCreatePostDialog] = useState(false);
	const [newPost, setNewPost] = useState({
		description: "",
		image: null,
		video: "",
	});
	const messageInputRef = useRef(null);

	// RTK Query hooks
	const {
		data: oneLinkData,
		isLoading: isLoadingOneLink,
		error: oneLinkError,
		refetch: refetchOneLink,
	} = useGetOneLinkDetailsQuery();

	const {
		data: oneLinkRequestsData,
		isLoading: isLoadingRequests,
		error: requestsError,
	} = useGetOneLinkRequestQuery(oneLinkData?.data?.startUpId, {
		skip: !oneLinkData?.data?.startUpId,
	});

	const [updateIntroMessage, { isLoading: isUpdatingMessage }] =
		useUpdateIntroMessageMutation();
	const [createSecretKey, { isLoading: isCreatingKey }] =
		useCreateSecretKeyMutation();
	const [updateSecretKey, { isLoading: isUpdatingKey }] =
		useUpdateSecretKeyMutation();

	// Mock company updates - in a real app, this would come from an API
	const [companyUpdates, setCompanyUpdates] = useState([
		{
			_id: "post1",
			description:
				"We're excited to announce our new product launch next month! Stay tuned for more updates.",
			image: "/placeholder.svg?height=200&width=400",
			createdAt: "2023-05-15T10:30:00Z",
			likes: ["user1", "user2", "user3"],
		},
		{
			_id: "post2",
			description:
				"Our team has grown by 30% this quarter. We're now hiring for several positions in engineering and marketing.",
			video: "https://example.com/video.mp4",
			createdAt: "2023-04-20T14:45:00Z",
			likes: ["user1", "user4"],
		},
	]);

	const companyData = oneLinkData?.data;
	const pendingRequestsCount = oneLinkRequestsData?.data?.length || 0;

	// Filter posts by selected month
	const filteredUpdates =
		selectedMonth !== "all"
			? companyUpdates.filter((post) => {
					const postMonth = new Date(post.createdAt).getMonth() + 1;
					return postMonth === Number.parseInt(selectedMonth);
			  })
			: companyUpdates;

	// Handle copy OneLink URL
	const handleCopyLink = () => {
		if (!companyData?.oneLink || !companyData?.oneLinkId) {
			toast.error("OneLink URL not available");
			return;
		}

		const oneLinkUrl = `thecapitalhub.in/onelink/${companyData.oneLink}/${companyData.oneLinkId}`;
		navigator.clipboard.writeText(oneLinkUrl);
		toast.success("Link copied - OneLink URL has been copied to clipboard");
	};

	// Handle send message
	const handleSendMessage = async () => {
		if (!newMessage.trim()) {
			toast.error("Please enter a message");
			return;
		}

		try {
			const formattedMessage = newMessage.replace(/\n/g, "<br/>");

			await updateIntroMessage({
				introductoryMessage: formattedMessage,
			}).unwrap();

			setNewMessage("");
			toast.success(
				"Message updated - Your introductory message has been updated"
			);

			// Refetch to get updated data
			refetchOneLink();
		} catch (error) {
			console.error("Error updating message:", error);
			toast.error(
				error?.data?.message || "Failed to update message. Please try again."
			);
		}
	};

	// Handle create post
	const handleCreatePost = () => {
		if (!newPost.description.trim()) {
			toast.error("Please enter a description for your post");
			return;
		}

		// In a real app, this would be an API call
		const newUpdate = {
			_id: `post${Date.now()}`,
			description: newPost.description,
			image: newPost.image,
			video: newPost.video,
			createdAt: new Date().toISOString(),
			likes: [],
		};

		setCompanyUpdates((prev) => [newUpdate, ...prev]);
		setNewPost({ description: "", image: null, video: "" });
		setShowCreatePostDialog(false);

		toast.success("Post created - Your company update has been posted");
	};

	// Handle delete post
	const handleDeletePost = (postId) => {
		// In a real app, this would be an API call
		setCompanyUpdates((prev) => prev.filter((post) => post._id !== postId));
		toast.success("Post deleted - Your company update has been removed");
	};

	// Loading skeleton component
	const LoadingSkeleton = () => (
		<div className="space-y-6">
			{[1, 2, 3].map((i) => (
				<Card key={i} className="border-none bg-[var(--background-primary)]">
					<CardHeader>
						<Skeleton className="h-6 w-1/3" />
						<Skeleton className="h-4 w-2/3" />
					</CardHeader>
					<CardContent>
						<div className="space-y-4">
							<Skeleton className="h-10 w-full" />
							<Skeleton className="h-20 w-full" />
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	);

	// Error component
	const ErrorDisplay = ({ error, onRetry }) => (
		<Alert className="border-red-200 bg-red-50">
			<AlertCircle className="h-4 w-4" />
			<AlertDescription className="flex items-center justify-between">
				<span>
					{error?.data?.message ||
						"Failed to load OneLink data. Please try again."}
				</span>
				<Button
					variant="outline"
					size="sm"
					onClick={onRetry}
					className="ml-4 bg-transparent"
				>
					Retry
				</Button>
			</AlertDescription>
		</Alert>
	);

	// Show loading state
	if (isLoadingOneLink) {
		return <LoadingSkeleton />;
	}

	// Show error state
	if (oneLinkError) {
		return <ErrorDisplay error={oneLinkError} onRetry={refetchOneLink} />;
	}

	// Show message if no OneLink data
	if (!companyData) {
		return (
			<Card className="border-none bg-[var(--background-primary)]">
				<CardContent className="p-8 text-center">
					<MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50 mb-4" />
					<h3 className="font-medium text-lg mb-2">No OneLink Found</h3>
					<p className="text-muted-foreground mb-4">
						You need to create a company profile first to access OneLink
						features.
					</p>
					<Button
						onClick={() => (window.location.href = "/company-profile")}
						className="bg-orange-500 hover:bg-orange-600 text-white"
					>
						Create Company Profile
					</Button>
				</CardContent>
			</Card>
		);
	}

	return (
		<div className="space-y-6">
			{/* OneLink Requests Banner */}
			<Card className="bg-orange-500/10 border-orange-500/20">
				<CardContent className="p-4">
					<div className="flex flex-col md:flex-row gap-4 md:gap-0 items-center space-x-4">
						<div className="bg-orange-500/20 p-2 rounded-full">
							<Bell className="h-5 w-5 text-orange-500" />
						</div>
						<div className="flex-1">
							<h3 className="font-medium text-xl text-center md:text-left">
								View OneLink Requests
								{pendingRequestsCount > 0 && (
									<span className="ml-2 bg-orange-500 text-white text-sm px-2 py-1 rounded-full">
										{pendingRequestsCount}
									</span>
								)}
							</h3>
							<p className="text-sm text-muted-foreground text-center md:text-left">
								Review and manage access requests for your company profile
							</p>
						</div>
						<Button
							variant="outline"
							onClick={() => setShowRequestsDialog(true)}
							disabled={isLoadingRequests}
							className="bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer border-none"
						>
							{isLoadingRequests ? (
								<>
									<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									Loading...
								</>
							) : (
								"View Requests"
							)}
						</Button>
					</div>
				</CardContent>
			</Card>

			{/* OneLink URL Section */}
			<Card className="border-none bg-[var(--background-primary)]">
				<CardHeader className="pb-3">
					<CardTitle className="text-xl">
						Share your startup details with OneLink
					</CardTitle>
					<CardDescription>
						Your unique OneLink URL can be shared with investors and partners
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="flex items-center space-x-2">
						<div className="bg-orange-500 p-2 rounded-md">
							<Link className="h-5 w-5 text-white" />
						</div>
						<div className="flex-1 relative">
							<Input
								value={
									companyData?.oneLink
										? companyData?.oneLink
										: "OneLink not available"
								}
								readOnly
								className="pr-20 bg-[var(--background-tertiary)] border-white/20 focus-visible:ring-1 focus:ring-orange-500"
							/>
							<div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer"
									onClick={handleCopyLink}
									disabled={!companyData?.oneLink}
								>
									<Copy className="h-4 w-4" />
								</Button>
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer"
									onClick={() => setShowShareDialog(true)}
									disabled={!companyData?.oneLink}
								>
									<Share2 className="h-4 w-4" />
								</Button>
							</div>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Introductory Message Section */}
			<Card className="border-none bg-[var(--background-primary)]">
				<CardHeader className="flex flex-col md:flex-row items-center justify-between pb-2 space-y-0">
					<CardTitle className="text-xl">Introductory message</CardTitle>
					<Button
						variant="link"
						onClick={() => setShowPreviousMessages(true)}
						className="h-8 px-2 cursor-pointer"
						disabled={!companyData?.previousIntroductoryMessage?.length}
					>
						Show Previous Messages
					</Button>
				</CardHeader>
				<CardContent className="space-y-4">
					{companyData?.introductoryMessage && (
						<div className="bg-muted p-4 rounded-md">
							<p
								dangerouslySetInnerHTML={{
									__html: companyData.introductoryMessage,
								}}
							/>
						</div>
					)}
					<div className="flex items-center relative">
						<Textarea
							ref={messageInputRef}
							placeholder="Type your message here..."
							value={newMessage}
							onChange={(e) => setNewMessage(e.target.value)}
							onKeyDown={(e) => {
								if (e.key === "Enter" && !e.shiftKey) {
									e.preventDefault();
									handleSendMessage();
								}
							}}
							disabled={isUpdatingMessage}
							className="min-h-[80px] flex-1 bg-[var(--background-tertiary)] border-white/20 focus-visible:ring-1 focus:ring-orange-500"
						/>
						<Button
							onClick={handleSendMessage}
							disabled={isUpdatingMessage || !newMessage.trim()}
							className="absolute right-2 bottom-2 h-10 w-10 p-0 bg-orange-500 hover:bg-orange-600 text-white"
						>
							{isUpdatingMessage ? (
								<Loader2 className="h-4 w-4 animate-spin" />
							) : (
								<Send className="h-4 w-4" />
							)}
						</Button>
					</div>
				</CardContent>
			</Card>

			{/* Company Updates Section */}
			<Card className="border-none bg-[var(--background-primary)]">
				<CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
					<CardTitle className="text-xl">Company update</CardTitle>
					<Button
						onClick={() => setShowCreatePostDialog(true)}
						className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
					>
						<Plus className="mr-2 h-4 w-4 hidden sm:block" />
						Create Post
					</Button>
				</CardHeader>
				<CardContent className="space-y-4">
					<Select value={selectedMonth} onValueChange={setSelectedMonth}>
						<SelectTrigger className="w-[180px] border-white/20 bg-[var(--background-tertiary)]">
							<SelectValue placeholder="Select Month" />
						</SelectTrigger>
						<SelectContent className="border-white/20 bg-[var(--background-tertiary)]">
							<SelectItem value="all">All Months</SelectItem>
							{months.map((month) => (
								<SelectItem
									key={month.value}
									value={month.value}
									className="cursor-pointer hover:bg-[var(--background-secondary)]"
								>
									{month.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>

					<div className="space-y-4 mt-4">
						{filteredUpdates.length > 0 ? (
							<div className="flex flex-nowrap gap-4 overflow-x-auto pb-4">
								{filteredUpdates.map((update) => (
									<CompanyUpdateCard
										key={update._id}
										update={update}
										onDelete={() => handleDeletePost(update._id)}
									/>
								))}
							</div>
						) : (
							<div className="text-center py-8 text-muted-foreground">
								<MessageSquare className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3" />
								<h3 className="font-medium text-lg mb-1">
									No Company Update Posts
								</h3>
								<p className="text-sm">
									Create your first company update to share news and milestones
									with your network.
								</p>
							</div>
						)}
					</div>
				</CardContent>
			</Card>

			{/* Traction and Readiness Update section */}
			<TractionUpdate startupId={companyData?.startUpId} />
			<ReadinessAssessment startupId={companyData?.startUpId} />

			{/* Share OneLink Dialog */}
			{companyData && (
				<OneLinkShareDialog
					open={showShareDialog}
					onClose={() => setShowShareDialog(false)}
					oneLinkUrl={`thecapitalhub.in/onelink/${companyData.oneLink}/${companyData.oneLinkId}`}
					introMessage={companyData.introductoryMessage}
					companyData={companyData}
				/>
			)}

			{/* OneLink Requests Dialog */}
			<OneLinkRequestsDialog
				open={showRequestsDialog}
				onClose={() => setShowRequestsDialog(false)}
				startUpId={companyData?.startUpId}
			/>

			{/* Previous Messages Dialog */}
			<PreviousMessagesDialog
				open={showPreviousMessages}
				onClose={() => setShowPreviousMessages(false)}
				messages={companyData?.previousIntroductoryMessage || []}
			/>

			{/* Create Post Dialog */}
			<Dialog
				open={showCreatePostDialog}
				onOpenChange={setShowCreatePostDialog}
			>
				<DialogContent className="sm:max-w-[500px] border-white/20 bg-[var(--background-primary)]">
					<DialogHeader>
						<DialogTitle>Create Company Update</DialogTitle>
					</DialogHeader>
					<div className="space-y-4 py-4">
						<Textarea
							placeholder="What's new with your company?"
							value={newPost.description}
							onChange={(e) =>
								setNewPost({ ...newPost, description: e.target.value })
							}
							className="min-h-[150px] border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-1 focus:ring-orange-500"
						/>
						<div className="flex flex-col space-y-2">
							<label className="text-sm font-medium">
								Image URL (optional)
							</label>
							<Input
								placeholder="https://example.com/image.jpg"
								value={newPost.image || ""}
								onChange={(e) =>
									setNewPost({ ...newPost, image: e.target.value })
								}
								className="border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-1 focus:ring-orange-500"
							/>
						</div>
						<div className="flex flex-col space-y-2">
							<label className="text-sm font-medium">
								Video URL (optional)
							</label>
							<Input
								placeholder="https://example.com/video.mp4"
								value={newPost.video || ""}
								onChange={(e) =>
									setNewPost({ ...newPost, video: e.target.value })
								}
								className="border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-1 focus:ring-orange-500"
							/>
						</div>
					</div>
					<DialogFooter>
						<Button
							onClick={() => setShowCreatePostDialog(false)}
							className="bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer mr-4"
						>
							Cancel
						</Button>
						<Button
							onClick={handleCreatePost}
							disabled={!newPost.description.trim()}
							className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
						>
							Post Update
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
