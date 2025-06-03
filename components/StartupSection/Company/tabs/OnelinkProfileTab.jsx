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
} from "lucide-react";
import toast from "react-hot-toast";
import OneLinkShareDialog from "@/components/StartupSection/Company/onelink/OneLinkShareDialog.jsx";
import OneLinkRequestsDialog from "@/components/StartupSection/Company/onelink/OneLinkRequestsDialog.jsx";
import CompanyUpdateCard from "@/components/StartupSection/Company/onelink/CompanyUpdateCard.jsx";
import PreviousMessagesDialog from "@/components/StartupSection/Company/onelink/PreviousMessagesDialog.jsx";

import TractionUpdate from "@/components/StartupSection/Company/onelink/TractionUpdate.jsx";
import ReadinessAssessment from "@/components/StartupSection/Company/onelink/ReadinessAssessment.jsx";

// Mock data - in a real app, this would come from an API
const mockCompanyData = {
	_id: "company123",
	oneLink: "capitalhub11",
	oneLinkId: "297098",
	introductoryMessage: "Hi there,<br/>Please check my one link",
	previousIntroductoryMessage: [
		"Hi Ranveer,<br/>I'm looking forward to raise funds. Check my One link",
		"Hi Pranshu,<br/>Please check my one link",
		"Hi<br/>",
		"Hi Pranshu,<br/>Please check my one link",
	],
};

const mockCompanyUpdates = [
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
];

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
	const [companyData, setCompanyData] = useState(mockCompanyData);
	const [companyUpdates, setCompanyUpdates] = useState(mockCompanyUpdates);
	const [newMessage, setNewMessage] = useState("");
	const [selectedMonth, setSelectedMonth] = useState("all"); // Updated default value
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
		const oneLinkUrl = `thecapitalhub.in/onelink/${companyData.oneLink}/${companyData.oneLinkId}`;
		navigator.clipboard.writeText(oneLinkUrl);
		toast.success("Link copied - OneLink URL has been copied to clipboard");
	};

	// Handle send message
	const handleSendMessage = () => {
		if (!newMessage.trim()) return;

		const formattedMessage = newMessage.replace(/\n/g, "<br/>");

		// In a real app, this would be an API call
		setCompanyData((prev) => ({
			...prev,
			previousIntroductoryMessage: [
				...prev.previousIntroductoryMessage,
				prev.introductoryMessage,
			],
			introductoryMessage: formattedMessage,
		}));

		setNewMessage("");

		toast.success(
			"Message updated - Your introductory message has been updated"
		);
	};

	// Handle create post
	const handleCreatePost = () => {
		if (!newPost.description.trim()) return;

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
							</h3>
							<p className="text-sm text-muted-foreground text-center md:text-left">
								Review and manage access requests for your company profile
							</p>
						</div>
						<Button
							variant="outline"
							onClick={() => setShowRequestsDialog(true)}
							className="bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer border-none"
						>
							View Requests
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
								value={`thecapitalhub.in/onelink/${companyData.oneLink}/${companyData.oneLinkId}`}
								readOnly
								className="pr-20 bg-[var(--background-tertiary)] border-white/20 focus-visible:ring-1 focus:ring-orange-500"
							/>
							<div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer"
									onClick={handleCopyLink}
								>
									<Copy className="h-4 w-4" />
								</Button>
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 text-muted-foreground hover:text-foreground cursor-pointer"
									onClick={() => setShowShareDialog(true)}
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
				<CardHeader className="flex flex-col  md:flex-row items-center justify-between pb-2 space-y-0">
					<CardTitle className="text-xl">Introductory message</CardTitle>
					<Button
						variant="link"
						onClick={() => setShowPreviousMessages(true)}
						className="h-8 px-2 cursor-pointer"
					>
						Show Previous Messages
					</Button>
				</CardHeader>
				<CardContent className="space-y-4">
					{companyData.introductoryMessage && (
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
							className="min-h-[80px] flex-1 bg-[var(--background-tertiary)] border-white/20 focus-visible:ring-1 focus:ring-orange-500"
						/>
						<Send
							className="text-orange-500 hover:text-orange-600 h-10 w-10 p-0 flex-shrink-0 absolute right-5 cursor-pointer"
							onClick={handleSendMessage}
						/>
					</div>
				</CardContent>
			</Card>

			{/* Company Updates Section */}
			<Card className="border-none bg-[var(--background-primary)]">
				<CardHeader className="flex :flex-row items-center justify-between pb-2 space-y-0">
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
						<SelectContent className=" border-white/20 bg-[var(--background-tertiary)]">
							<SelectItem value="all">All Months</SelectItem>{" "}
							{/* Updated value prop */}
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
			<TractionUpdate />

			<ReadinessAssessment />

			{/* Share OneLink Dialog */}
			<OneLinkShareDialog
				open={showShareDialog}
				onClose={() => setShowShareDialog(false)}
				oneLinkUrl={`thecapitalhub.in/onelink/${companyData.oneLink}/${companyData.oneLinkId}`}
				introMessage={companyData.introductoryMessage}
			/>

			{/* OneLink Requests Dialog */}
			<OneLinkRequestsDialog
				open={showRequestsDialog}
				onClose={() => setShowRequestsDialog(false)}
			/>

			{/* Previous Messages Dialog */}
			<PreviousMessagesDialog
				open={showPreviousMessages}
				onClose={() => setShowPreviousMessages(false)}
				messages={companyData.previousIntroductoryMessage}
			/>

			{/* Create Post Dialog */}
			<Dialog
				open={showCreatePostDialog}
				onOpenChange={setShowCreatePostDialog}
			>
				<DialogContent className="sm:max-w-[500px]  border-white/20 bg-[var(--background-primary)]">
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
							className="min-h-[150px] border-white/20 bg-[var(--background-tertiary)]  focus-visible:ring-1 focus:ring-orange-500"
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
								className=" border-white/20 bg-[var(--background-tertiary)]  focus-visible:ring-1 focus:ring-orange-500"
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
								className=" border-white/20 bg-[var(--background-tertiary)]  focus-visible:ring-1 focus:ring-orange-500"
							/>
						</div>
					</div>
					<DialogFooter>
						<Button
							// variant="outline"
							onClick={() => setShowCreatePostDialog(false)}
							className="bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer mr-4"
						>
							Cancel
						</Button>
						<Button
							onClick={handleCreatePost}
							disabled={!newPost.description.trim()}
							className="bg-orange-500 hover:bg-orange-600 text-white"
						>
							Post Update
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
