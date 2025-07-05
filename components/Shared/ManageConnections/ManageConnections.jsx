"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, UserX, X, Check } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import {
	useGetPendingConnectionRequestsQuery,
	useGetSentPendingConnectionRequestsQuery,
	useGetUserConnectionsQuery,
	useAcceptConnectionRequestMutation,
	useRejectConnectionRequestMutation,
	useCancelConnectionRequestMutation,
	useRemoveConnectionMutation,
} from "@/redux/api/connectionApi.js";

const ConnectionCard = ({
	connection,
	type,
	onAction,
	highlightColor,
	isLoading,
}) => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			transition={{ duration: 0.3 }}
			className="flex items-center justify-between py-4 border-b border-white/20"
		>
			<div className="flex items-center gap-4">
				<div className="h-12 w-12 flex items-center justify-center">
					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Avatar className="h-10 w-10 border cursor-pointer">
							<AvatarImage
								src={
									connection.profilePicture ||
									connection.userImage ||
									"/placeholder.svg"
								}
								alt={
									connection.name ||
									`${connection.firstName} ${connection.lastName}`
								}
							/>
							<AvatarFallback>
								{connection.name
									? connection.name.substring(0, 2).toUpperCase()
									: `${connection.firstName?.[0] || ""}${
											connection.lastName?.[0] || ""
									  }`.toUpperCase()}
							</AvatarFallback>
						</Avatar>
					</motion.div>
				</div>
				<div>
					<p className="font-medium">
						{connection.name ||
							`${connection.firstName || ""} ${
								connection.lastName || ""
							}`.trim()}
					</p>
					<p className="text-sm text-gray-400">
						{connection.title ||
							connection.designation ||
							connection.jobTitle ||
							""}
					</p>
					{connection.company && (
						<p className="text-xs text-gray-500">at {connection.company}</p>
					)}
					{(type === "received" || type === "sent") && connection.createdAt && (
						<p className="text-xs text-gray-500 mt-1">
							{new Date(connection.createdAt).toLocaleDateString()}
						</p>
					)}
				</div>
			</div>

			{type === "accepted" && (
				<Button
					variant="secondary"
					className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer rounded-full min-w-[140px]"
					onClick={() =>
						onAction(connection._id || connection.userId, "remove", connection)
					}
					disabled={isLoading}
				>
					{isLoading ? (
						<>
							<Loader2 className="h-4 w-4 mr-2 animate-spin" />
							Removing...
						</>
					) : (
						<>
							<UserX className="h-4 w-4 mr-2" />
							Remove
						</>
					)}
				</Button>
			)}

			{type === "sent" && (
				<Button
					variant="secondary"
					className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer rounded-full min-w-[120px]"
					onClick={() => onAction(connection._id, "cancel", connection)}
					disabled={isLoading}
				>
					{isLoading ? (
						<>
							<Loader2 className="h-4 w-4 mr-2 animate-spin" />
							Canceling...
						</>
					) : (
						<>
							<X className="h-4 w-4 mr-2" />
							Cancel
						</>
					)}
				</Button>
			)}

			{type === "received" && (
				<div className="flex gap-2">
					<Button
						variant="secondary"
						className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer rounded-full"
						onClick={() => onAction(connection._id, "reject", connection)}
						disabled={isLoading}
					>
						{isLoading ? (
							<Loader2 className="h-4 w-4 animate-spin" />
						) : (
							<>
								<X className="h-4 w-4 mr-1" />
								Reject
							</>
						)}
					</Button>
					<Button
						className={`bg-${highlightColor}-400 hover:bg-${highlightColor}-500 text-black cursor-pointer rounded-full`}
						onClick={() => onAction(connection._id, "accept", connection)}
						disabled={isLoading}
					>
						{isLoading ? (
							<Loader2 className="h-4 w-4 animate-spin" />
						) : (
							<>
								<Check className="h-4 w-4 mr-1" />
								Accept
							</>
						)}
					</Button>
				</div>
			)}
		</motion.div>
	);
};

// Skeleton loader for connections
const ConnectionCardSkeleton = () => {
	return (
		<div className="flex items-center justify-between py-4 border-b border-gray-800">
			<div className="flex items-center gap-4">
				<Skeleton className="h-12 w-12 rounded-full bg-gray-800" />
				<div>
					<Skeleton className="h-5 w-40 bg-gray-800 mb-2" />
					<Skeleton className="h-4 w-32 bg-gray-800" />
				</div>
			</div>
			<Skeleton className="h-10 w-36 rounded-full bg-gray-800" />
		</div>
	);
};

export default function ManageConnections() {
	const { highlightColor } = useCurrentSection();
	const [activeTab, setActiveTab] = useState("received");
	const [processingIds, setProcessingIds] = useState(new Set());

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);
	const userId = currentUser?._id;

	// RTK Query hooks
	const {
		data: pendingRequestsData,
		isLoading: isLoadingPending,
		isError: isPendingError,
		refetch: refetchPending,
	} = useGetPendingConnectionRequestsQuery(undefined, {
		skip: !userId,
	});

	const {
		data: sentRequestsData,
		isLoading: isLoadingSent,
		isError: isSentError,
		refetch: refetchSent,
	} = useGetSentPendingConnectionRequestsQuery(undefined, {
		skip: !userId,
	});

	const {
		data: connectionsData,
		isLoading: isLoadingConnections,
		isError: isConnectionsError,
		refetch: refetchConnections,
	} = useGetUserConnectionsQuery(userId, {
		skip: !userId,
	});

	// Mutation hooks
	const [acceptConnectionRequest] = useAcceptConnectionRequestMutation();
	const [rejectConnectionRequest] = useRejectConnectionRequestMutation();
	const [cancelConnectionRequest] = useCancelConnectionRequestMutation();
	const [removeConnection] = useRemoveConnectionMutation();

	const handleAction = async (id, action, connection) => {
		if (!id || processingIds.has(id)) return;

		try {
			// Add to processing set to prevent multiple clicks
			setProcessingIds((prev) => new Set(prev).add(id));

			let result;
			let successMessage = "";

			switch (action) {
				case "accept":
					result = await acceptConnectionRequest(id).unwrap();
					successMessage = `Connection request from ${
						connection.name || `${connection.firstName} ${connection.lastName}`
					} accepted!`;
					break;

				case "reject":
					result = await rejectConnectionRequest(id).unwrap();
					successMessage = `Connection request from ${
						connection.name || `${connection.firstName} ${connection.lastName}`
					} rejected.`;
					break;

				case "cancel":
					result = await cancelConnectionRequest(id).unwrap();
					successMessage = `Connection request to ${
						connection.name || `${connection.firstName} ${connection.lastName}`
					} canceled.`;
					break;

				case "remove":
					result = await removeConnection(id).unwrap();
					successMessage = `Connection with ${
						connection.name || `${connection.firstName} ${connection.lastName}`
					} removed.`;
					break;

				default:
					throw new Error("Invalid action");
			}

			toast.success(successMessage);
		} catch (error) {
			console.error(`Failed to ${action} connection:`, error);

			toast.error("Something went wrong. Please try again.");
		} finally {
			// Remove from processing set
			setProcessingIds((prev) => {
				const newSet = new Set(prev);
				newSet.delete(id);
				return newSet;
			});
		}
	};

	const renderTabContent = (type) => {
		let data, isLoading, isError, refetch;

		switch (type) {
			case "received":
				data = pendingRequestsData?.data || [];
				isLoading = isLoadingPending;
				isError = isPendingError;
				refetch = refetchPending;
				break;
			case "sent":
				data = sentRequestsData?.data || [];
				isLoading = isLoadingSent;
				isError = isSentError;
				refetch = refetchSent;
				break;
			case "accepted":
				data = connectionsData?.data || [];
				isLoading = isLoadingConnections;
				isError = isConnectionsError;
				refetch = refetchConnections;
				break;
			default:
				return null;
		}

		if (isLoading) {
			return (
				<>
					<ConnectionCardSkeleton />
					<ConnectionCardSkeleton />
					<ConnectionCardSkeleton />
				</>
			);
		}

		if (isError) {
			return (
				<div className="text-center py-8">
					<p className="text-gray-400 mb-4">
						Failed to load {type} connections
					</p>
					<Button variant="outline" onClick={() => refetch()} size="sm">
						Try Again
					</Button>
				</div>
			);
		}

		if (!data.length) {
			const emptyMessages = {
				received: "No connection requests received.",
				sent: "No connection requests sent.",
				accepted: "No accepted connections.",
			};

			return (
				<motion.p
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					className="text-gray-400 py-8 text-center"
				>
					{emptyMessages[type]}
				</motion.p>
			);
		}

		return (
			<AnimatePresence>
				{data.map((connection, index) => (
					<ConnectionCard
						key={connection._id}
						connection={connection}
						type={type}
						onAction={handleAction}
						highlightColor={highlightColor}
						isLoading={processingIds.has(connection._id)}
					/>
				))}
			</AnimatePresence>
		);
	};

	return (
		<div className="w-full flex justify-center p-6">
			<div className="w-full bg-[#121212] rounded-xl p-6">
				<h2 className="text-2xl font-semibold mb-6">Manage Connections</h2>

				<Tabs
					defaultValue="received"
					value={activeTab}
					onValueChange={setActiveTab}
				>
					<TabsList className="bg-transparent border-b border-white/20 w-full justify-start gap-6">
						<TabsTrigger
							value="received"
							className={`pb-2 px-0 data-[state=active]:border-b-2 data-[state=active]:border-${highlightColor}-400 data-[state=active]:text-${highlightColor}-400 rounded-none cursor-pointer`}
						>
							Received ({pendingRequestsData?.data?.length || 0})
						</TabsTrigger>
						<TabsTrigger
							value="sent"
							className={`pb-2 px-0 data-[state=active]:border-b-2 data-[state=active]:border-${highlightColor}-400 data-[state=active]:text-${highlightColor}-400 rounded-none cursor-pointer`}
						>
							Sent ({sentRequestsData?.data?.length || 0})
						</TabsTrigger>
						<TabsTrigger
							value="accepted"
							className={`pb-2 px-0 data-[state=active]:border-b-2 data-[state=active]:border-${highlightColor}-400 data-[state=active]:text-${highlightColor}-400 rounded-none cursor-pointer`}
						>
							Connected ({connectionsData?.data?.length || 0})
						</TabsTrigger>
					</TabsList>

					<TabsContent value="received">
						{renderTabContent("received")}
					</TabsContent>

					<TabsContent value="sent">{renderTabContent("sent")}</TabsContent>

					<TabsContent value="accepted">
						{renderTabContent("accepted")}
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
}
