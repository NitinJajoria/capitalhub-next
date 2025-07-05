"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "react-hot-toast";
import {
	MapPin,
	Share2,
	Loader2,
	UserPlus,
	CheckCheck,
	Clock,
} from "lucide-react";
import { formatConnectionCount } from "@/lib/utils";
import { useSendConnectionRequestMutation } from "@/redux/api/connectionApi.js";

export default function ProfileSidebar({
	userData,
	isPrivate,
	onShare,
	onConnect,
	onScrollToSection,
	activeSection,
}) {
	console.log("userData", userData);

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);
	const currentUserId = currentUser?._id;

	// Local state for connection status
	const [localConnectionStatus, setLocalConnectionStatus] = useState(
		userData?.userProfile.connectionStatus || "not_connected"
	);
	const [isProcessing, setIsProcessing] = useState(false);

	// RTK Query mutation hook
	const [sendConnectionRequest, { isLoading: isSendingRequest }] =
		useSendConnectionRequestMutation();

	// Don't show connect button for own profile
	const isOwnProfile = currentUserId === userData?.userProfile._id;

	const handleConnect = async () => {
		if (
			!userData?._id ||
			isOwnProfile ||
			localConnectionStatus !== "not_connected"
		)
			return;

		try {
			setIsProcessing(true);

			const result = await sendConnectionRequest(userData._id).unwrap();

			// Update local status optimistically
			setLocalConnectionStatus("pending");

			// toast({
			// 	title: "Connection Request Sent",
			// 	description: `Your connection request has been sent to ${userData.firstName} ${userData.lastName}.`,
			// 	variant: "default",
			// });
			toast.success("Connection Request Sent");

			// Call the parent onConnect callback if provided
			if (onConnect) {
				onConnect();
			}
		} catch (error) {
			console.error("Failed to send connection request:", error);

			// toast({
			// 	title: "Failed to Send Request",
			// 	description:
			// 		error?.data?.message || "Something went wrong. Please try again.",
			// 	variant: "destructive",
			// });

			toast.error("Something went wrong. Please try again.");
		} finally {
			setIsProcessing(false);
		}
	};

	const getConnectionButton = () => {
		// Don't show button for own profile
		if (isOwnProfile) return null;

		const isLoading = isSendingRequest || isProcessing;

		switch (localConnectionStatus) {
			case "not_connected":
				return (
					<Button
						className="flex-1 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
						onClick={handleConnect}
						disabled={isLoading}
					>
						{isLoading ? (
							<>
								<Loader2 className="h-4 w-4 mr-2 animate-spin" />
								Sending...
							</>
						) : (
							<>
								<UserPlus className="h-4 w-4 mr-2" />
								Connect
							</>
						)}
					</Button>
				);

			case "pending":
				return (
					<Button
						className="flex-1 bg-yellow-600 hover:bg-yellow-700 cursor-default"
						disabled
					>
						<Clock className="h-4 w-4 mr-2" />
						Request Sent
					</Button>
				);

			case "accepted":
				return (
					<Button
						className="flex-1 bg-green-600 hover:bg-green-700 cursor-default"
						disabled
					>
						<CheckCheck className="h-4 w-4 mr-2" />
						Connected
					</Button>
				);

			default:
				return (
					<Button
						className="flex-1 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
						onClick={handleConnect}
						disabled={isLoading}
					>
						{isLoading ? (
							<>
								<Loader2 className="h-4 w-4 mr-2 animate-spin" />
								Sending...
							</>
						) : (
							<>
								<UserPlus className="h-4 w-4 mr-2" />
								Connect
							</>
						)}
					</Button>
				);
		}
	};

	return (
		<div className="h-full">
			<div className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md h-full overflow-y-auto relative">
				<div className="flex flex-col items-center text-center">
					<Avatar className="h-40 w-40 mb-4">
						<AvatarImage
							src={userData?.userProfile.profilePicture || "/placeholder.svg"}
							alt={`${userData?.userProfile.firstName} ${userData?.userProfile.lastName}`}
							className="w-full h-full object-cover"
						/>
						<AvatarFallback>
							{userData?.userProfile.firstName?.[0]}
							{userData?.userProfile.lastName?.[0]}
						</AvatarFallback>
					</Avatar>

					<h1 className="text-2xl font-bold">
						{userData?.userProfile.firstName} {userData?.userProfile.lastName}
					</h1>

					<p className="text-muted-foreground mt-1">
						{userData?.userProfile.designation}{" "}
						{userData?.userProfile.companyName &&
							`of ${userData?.userProfile.companyName}`}
					</p>

					<div className="flex items-center mt-2 text-sm text-muted-foreground">
						<MapPin className="h-4 w-4 mr-1" />
						<span>
							{userData?.userProfile.location || "Location not specified"}
						</span>
					</div>

					{/* {isPrivate && userData?.userProfile.email && (
						<div className="mt-4 w-full">
							<div className="bg-primary/10 text-primary rounded-md px-3 py-2 text-sm">
								{userData.email}
							</div>
						</div>
					)} */}

					<div className="flex gap-2 mt-4 w-full">
						{!isPrivate && getConnectionButton()}
					</div>

					<div className="flex flex-col gap-4 w-full mt-6 text-center">
						<div className="flex justify-between">
							<p className="text-muted-foreground text-lg">Experience</p>
							<p className="font-medium">
								{userData?.userProfile.totalExperience} years
							</p>
						</div>

						<div className="flex justify-between">
							<p className="text-muted-foreground text-lg">Connections</p>
							<p className="font-medium">
								{/* {formatConnectionCount(userData?.userProfile.connections?.length || 0)} */}
								{userData?.userProfile.connections}
							</p>
						</div>

						<div className="flex justify-between">
							<p className="text-muted-foreground text-lg">Company</p>
							<p className="font-medium truncate">
								{userData?.userProfile.companyName || "Not specified"}
							</p>
						</div>
					</div>
				</div>

				<Button
					variant="default"
					className="w-14 h-14 absolute top-4 right-4 bg-gradient-to-r from-[#fd5901] to-[#9306ff] rounded-full hover:-translate-y-1 hover:translate-x-1 transition-transform cursor-pointer"
					onClick={onShare}
				>
					<Share2 size={30} className="h-8 w-8" />
				</Button>
			</div>
		</div>
	);
}
