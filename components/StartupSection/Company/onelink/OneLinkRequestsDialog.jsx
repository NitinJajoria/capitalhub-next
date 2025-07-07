"use client";

import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Check, X, Loader2, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import toast from "react-hot-toast";

// RTK Query imports
import {
	useGetOneLinkRequestQuery,
	useApproveOneLinkRequestMutation,
	useRejectOneLinkRequestMutation,
} from "@/redux/api/startupApi.js";

const DefaultAvatar =
	"https://res.cloudinary.com/drjt9guif/image/upload/v1723448166/TheCapitalHub/startUps/logos/viprylq9wb7e4qx6u8dt.webp";

export default function OneLinkRequestsDialog({ open, onClose, startUpId }) {
	// RTK Query hooks
	const {
		data: requestsData,
		isLoading,
		error,
		refetch,
	} = useGetOneLinkRequestQuery(startUpId, {
		skip: !startUpId || !open,
	});

	const [approveRequest, { isLoading: isApproving }] =
		useApproveOneLinkRequestMutation();
	const [rejectRequest, { isLoading: isRejecting }] =
		useRejectOneLinkRequestMutation();

	const [processingRequests, setProcessingRequests] = useState(new Set());

	const requests = requestsData?.data || [];

	const handleApprove = async (requestId) => {
		if (!startUpId) return;

		try {
			setProcessingRequests((prev) => new Set(prev).add(requestId));

			await approveRequest({
				startUpId,
				requestId,
			}).unwrap();

			toast.success(
				"Request approved - the user now has access to your OneLink"
			);

			// Refetch to get updated data
			refetch();
		} catch (error) {
			console.error("Error approving request:", error);
			toast.error(
				error?.data?.message || "Failed to approve request. Please try again."
			);
		} finally {
			setProcessingRequests((prev) => {
				const newSet = new Set(prev);
				newSet.delete(requestId);
				return newSet;
			});
		}
	};

	const handleReject = async (requestId) => {
		if (!startUpId) return;

		try {
			setProcessingRequests((prev) => new Set(prev).add(requestId));

			await rejectRequest({
				startUpId,
				requestId,
			}).unwrap();

			toast.success("Request rejected - the user's request has been denied");

			// Refetch to get updated data
			refetch();
		} catch (error) {
			console.error("Error rejecting request:", error);
			toast.error(
				error?.data?.message || "Failed to reject request. Please try again."
			);
		} finally {
			setProcessingRequests((prev) => {
				const newSet = new Set(prev);
				newSet.delete(requestId);
				return newSet;
			});
		}
	};

	// Loading skeleton
	const LoadingSkeleton = () => (
		<div className="space-y-4 py-4">
			{[1, 2, 3].map((i) => (
				<div
					key={i}
					className="border border-white/20 rounded-lg p-4 space-y-3 bg-[var(--background-tertiary)]"
				>
					<div className="flex items-center space-x-3">
						<Skeleton className="h-10 w-10 rounded-full" />
						<div className="flex-1 space-y-2">
							<Skeleton className="h-4 w-32" />
							<Skeleton className="h-3 w-48" />
						</div>
						<Skeleton className="h-6 w-16" />
					</div>
					<div className="space-y-2">
						<Skeleton className="h-4 w-24" />
						<Skeleton className="h-3 w-full" />
						<div className="flex justify-between">
							<Skeleton className="h-3 w-20" />
							<Skeleton className="h-3 w-20" />
						</div>
					</div>
					<div className="flex space-x-2">
						<Skeleton className="h-8 flex-1" />
						<Skeleton className="h-8 flex-1" />
					</div>
				</div>
			))}
		</div>
	);

	// Error component
	const ErrorDisplay = ({ error, onRetry }) => (
		<Alert className="border-red-200 bg-red-50 my-4">
			<AlertCircle className="h-4 w-4" />
			<AlertDescription className="flex items-center justify-between">
				<span>
					{error?.data?.message || "Failed to load requests. Please try again."}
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

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-xl border-white/20 bg-[var(--background-primary)]">
				<DialogHeader>
					<DialogTitle>OneLink Access Requests</DialogTitle>
				</DialogHeader>

				<div className="max-h-[60vh] overflow-y-auto">
					{isLoading ? (
						<LoadingSkeleton />
					) : error ? (
						<ErrorDisplay error={error} onRetry={refetch} />
					) : requests.length === 0 ? (
						<div className="text-center py-8 text-muted-foreground">
							<p>No pending requests</p>
						</div>
					) : (
						<div className="space-y-4 py-4">
							{requests.map((request) => {
								const isProcessing = processingRequests.has(request._id);

								return (
									<div
										key={request._id}
										className="border border-white/20 rounded-lg p-4 space-y-3 bg-[var(--background-tertiary)]"
									>
										<div className="flex items-center space-x-3">
											<Avatar>
												<AvatarImage
													src={request.userId?.profilePicture || DefaultAvatar}
													alt={request.userId?.firstName || "User"}
												/>
												<AvatarFallback>
													{request.userId?.firstName?.charAt(0) || "U"}
													{request.userId?.lastName?.charAt(0) || ""}
												</AvatarFallback>
											</Avatar>
											<div className="flex-1 min-w-0">
												<p className="font-medium truncate">
													{request.userId?.firstName} {request.userId?.lastName}
												</p>
												<p className="text-sm text-muted-foreground truncate">
													{request.userId?.email}
												</p>
											</div>
											<Badge
												className={
													request.status === "pending"
														? "bg-yellow-500"
														: request.status === "approved"
														? "bg-green-500"
														: "bg-red-500"
												}
											>
												{request.status?.charAt(0).toUpperCase() +
													request.status?.slice(1)}
											</Badge>
										</div>

										{request.userId?.designation && (
											<div className="space-y-1">
												<p className="text-sm font-medium">
													Role: {request.userId?.designation}
												</p>

												<p className="text-sm">
													Company:{" "}
													{request.userId?.companyName ||
														request.userId?.investor?.companyName}
												</p>
											</div>
										)}

										{request.status === "pending" && (
											<div className="flex space-x-2 pt-2">
												<Button
													size="sm"
													className="flex-1 bg-green-500 hover:bg-green-600 text-white cursor-pointer"
													onClick={() => handleApprove(request._id)}
													disabled={isProcessing || isApproving}
												>
													{isProcessing ? (
														<>
															<Loader2 className="mr-2 h-4 w-4 animate-spin" />
															Processing...
														</>
													) : (
														<>
															<Check className="mr-2 h-4 w-4" />
															Approve
														</>
													)}
												</Button>
												<Button
													size="sm"
													variant="outline"
													className="flex-1 border-red-500 text-red-500 hover:bg-red-500/20 hover:text-white cursor-pointer bg-transparent"
													onClick={() => handleReject(request._id)}
													disabled={isProcessing || isRejecting}
												>
													{isProcessing ? (
														<>
															<Loader2 className="mr-2 h-4 w-4 animate-spin" />
															Processing...
														</>
													) : (
														<>
															<X className="mr-2 h-4 w-4" />
															Reject
														</>
													)}
												</Button>
											</div>
										)}
									</div>
								);
							})}
						</div>
					)}
				</div>

				<DialogFooter>
					<Button
						variant="secondary"
						onClick={onClose}
						className="bg-orange-500/50 hover:bg-orange-500 cursor-pointer"
					>
						Close
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
