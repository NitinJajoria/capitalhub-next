"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import {
	CheckCircle,
	CheckCheck,
	Loader2,
	UserPlus,
	Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import { useSendConnectionRequestMutation } from "@/redux/api/connectionApi.js";

export default function PostCardHeader({ post, pageTheme = "startup" }) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);
	const currentUserId = currentUser?._id;

	// Local state to track connection status updates
	const [localConnectionStatus, setLocalConnectionStatus] = useState(
		post.connection_status
	);
	const [isProcessing, setIsProcessing] = useState(false);

	// RTK Query mutation hook
	const [sendConnectionRequest, { isLoading: isSendingRequest }] =
		useSendConnectionRequestMutation();

	// Don't show connect button for own posts
	const isOwnPost = currentUserId === post.userId;

	const handleConnectionRequest = async () => {
		if (!post.userId || isOwnPost || localConnectionStatus !== "not_sent")
			return;

		try {
			setIsProcessing(true);

			const result = await sendConnectionRequest(post.userId).unwrap();

			// Update local status optimistically
			setLocalConnectionStatus("pending");

			toast.success("Connection Request Sent");
		} catch (error) {
			console.error("Failed to send connection request:", error);

			toast.error("Something went wrong. Please try again.");
		} finally {
			setIsProcessing(false);
		}
	};

	const getConnectionButton = () => {
		// Don't show button for own posts
		if (isOwnPost) return null;

		const isLoading = isSendingRequest || isProcessing;

		switch (localConnectionStatus) {
			case "not_sent":
				return (
					<Button
						variant="ghost"
						size="sm"
						className={`ml-1 h-6 text-${themeColor}-500 hover:text-${themeColor}-600 hover:bg-transparent px-2 min-w-[70px] cursor-pointer`}
						onClick={handleConnectionRequest}
						disabled={isLoading}
					>
						{isLoading ? (
							<>
								<Loader2 className="h-3 w-3 mr-1 animate-spin" />
								Sending...
							</>
						) : (
							<>
								<UserPlus className="h-3 w-3 mr-1" />
								Connect
							</>
						)}
					</Button>
				);

			case "pending":
				return (
					<Button
						variant="ghost"
						size="sm"
						className={`ml-1 h-6 text-yellow-500 hover:text-yellow-600 hover:bg-transparent px-2 cursor-default`}
						disabled
					>
						<Clock className="h-3 w-3 mr-1" />
						Pending
					</Button>
				);

			case "accepted":
				return (
					<Button
						variant="ghost"
						size="sm"
						className={`ml-1 h-6 text-green-500 hover:text-green-600 hover:bg-transparent px-2 cursor-default`}
						disabled
					>
						<CheckCheck className="h-3 w-3 mr-1" />
						Connected
					</Button>
				);

			default:
				return (
					<Button
						variant="ghost"
						size="sm"
						className={`ml-1 h-6 text-${themeColor}-500 hover:text-${themeColor}-600 hover:bg-transparent px-2`}
						onClick={handleConnectionRequest}
						disabled={isLoading}
					>
						{isLoading ? (
							<>
								<Loader2 className="h-3 w-3 mr-1 animate-spin" />
								Sending...
							</>
						) : (
							<>
								<UserPlus className="h-3 w-3 mr-1" />
								Connect
							</>
						)}
					</Button>
				);
		}
	};

	return (
		<motion.div
			className="p-4 flex items-start"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.2 }}
		>
			<Avatar className="h-12 w-12 mr-3">
				<AvatarImage
					src={post.userImage || "/placeholder.svg"}
					alt={`${post.userFirstName} ${post.userLastName}`}
					className="object-cover"
				/>
				<AvatarFallback>
					{post.userFirstName?.[0]?.toUpperCase() || ""}
					{post.userLastName?.[0]?.toUpperCase() || ""}
				</AvatarFallback>
			</Avatar>

			<div className="flex-1">
				<div className="flex items-center gap-1">
					<h3 className="font-semibold">
						{post.userFirstName + " " + post.userLastName}
					</h3>
					{post.userIsSubscribed && (
						<CheckCircle className={`h-4 w-4 text-${themeColor}-500`} />
					)}
					{getConnectionButton()}
				</div>

				<div className="flex gap-2 items-center text-xs text-muted-foreground mt-1">
					{post.userDesignation && (
						<p className="text-xs text-muted-foreground">
							{post.userDesignation}
						</p>
					)}

					<span>{post.createdAt}</span>
				</div>
			</div>

			{/* Uncomment and implement dropdown menu as needed */}
			{/* <DropdownMenu>
        <DropdownMenuTrigger asChild className="focus:outline-none">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 border-none focus:outline-none"
          >
            <MoreVertical className="h-4 w-4" />
            <span className="sr-only">More options</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="bg-[var(--background-secondary)] border-none relative z-10 text-center"
        >
          <DropdownMenuItem>Save post</DropdownMenuItem>
          <DropdownMenuItem>Hide post</DropdownMenuItem>
          <DropdownMenuItem>Report</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu> */}
		</motion.div>
	);
}
