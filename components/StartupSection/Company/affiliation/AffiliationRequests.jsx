// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
// import { Check, X } from "lucide-react";

// const DefaultAvatar =
// 	"https://res.cloudinary.com/drjt9guif/image/upload/v1723448166/TheCapitalHub/startUps/logos/viprylq9wb7e4qx6u8dt.webp";

// // Mock data - in a real app, this would come from an API
// const mockRequests = [
// 	{
// 		_id: "req1",
// 		memberId: {
// 			_id: "user1",
// 			firstName: "Meet",
// 			lastName: "Dev",
// 			email: "dev.capitalhub@gmail.com",
// 			profilePicture: DefaultAvatar,
// 		},
// 		role: "Developer",
// 		description: "I worked on the frontend development of the platform",
// 		startDate: "2023-05-04",
// 		endDate: "2025-05-04",
// 		status: "pending",
// 	},
// 	{
// 		_id: "req2",
// 		memberId: {
// 			_id: "user2",
// 			firstName: "Sarah",
// 			lastName: "Johnson",
// 			email: "sarah.j@example.com",
// 			profilePicture: DefaultAvatar,
// 		},
// 		role: "Marketing Specialist",
// 		description: "Managed social media campaigns and content strategy",
// 		startDate: "2023-06-15",
// 		endDate: "2024-12-31",
// 		status: "pending",
// 	},
// 	{
// 		_id: "req3",
// 		memberId: {
// 			_id: "user3",
// 			firstName: "Alex",
// 			lastName: "Kumar",
// 			email: "alex.k@example.com",
// 			profilePicture: DefaultAvatar,
// 		},
// 		role: "Product Manager",
// 		description: "Led product development and roadmap planning",
// 		startDate: "2023-03-10",
// 		endDate: "2024-09-30",
// 		status: "approved",
// 	},
// ];

// export default function AffiliationRequests() {
// 	const [requests, setRequests] = useState(mockRequests);

// 	const handleApprove = (requestId) => {
// 		// In a real app, this would be an API call
// 		setRequests(
// 			requests.map((req) =>
// 				req._id === requestId ? { ...req, status: "approved" } : req
// 			)
// 		);
// 	};

// 	const handleReject = (requestId) => {
// 		// In a real app, this would be an API call
// 		setRequests(
// 			requests.map((req) =>
// 				req._id === requestId ? { ...req, status: "rejected" } : req
// 			)
// 		);
// 	};

// 	return (
// 		<div className="space-y-4">
// 			{requests.map((request) => (
// 				<motion.div
// 					key={request._id}
// 					initial={{ opacity: 0 }}
// 					animate={{ opacity: 1 }}
// 					className="bg-[var(--background-tertiary)] border-none rounded-lg p-4 shadow"
// 				>
// 					<div className="flex flex-col space-y-4">
// 						<div className="flex items-center space-x-3">
// 							<Avatar className="h-12 w-12 border-2 border-orange-500">
// 								<AvatarImage
// 									src={request.memberId.profilePicture || DefaultAvatar}
// 									alt={`${request.memberId.firstName}'s avatar`}
// 									className="h-full w-full object-cover"
// 								/>
// 								<AvatarFallback>
// 									{request.memberId.firstName?.charAt(0)}
// 									{request.memberId.lastName?.charAt(0)}
// 								</AvatarFallback>
// 							</Avatar>
// 							<div>
// 								<h4 className="font-medium">
// 									{request.memberId.firstName} {request.memberId.lastName}
// 								</h4>
// 								<p className="text-sm text-muted-foreground">
// 									{request.memberId.email}
// 								</p>
// 							</div>
// 						</div>

// 						<div>
// 							<h5 className="font-medium">Role: {request.role}</h5>
// 							<p className="text-sm">{request.description}</p>
// 						</div>

// 						<div className="flex justify-between text-sm">
// 							<span>
// 								Start: {new Date(request.startDate).toLocaleDateString()}
// 							</span>
// 							<span>End: {new Date(request.endDate).toLocaleDateString()}</span>
// 						</div>

// 						<div className="flex justify-between items-center">
// 							<span
// 								className={`px-2 py-1 text-xs rounded-full ${
// 									request.status === "pending"
// 										? "bg-yellow-500/20 text-yellow-500"
// 										: request.status === "approved"
// 										? "bg-green-500/20 text-green-500"
// 										: "bg-red-500/20 text-red-500"
// 								}`}
// 							>
// 								{request.status.charAt(0).toUpperCase() +
// 									request.status.slice(1)}
// 							</span>

// 							{request.status === "pending" && (
// 								<div className="flex space-x-2">
// 									<Button
// 										size="sm"
// 										variant="outline"
// 										className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/50"
// 										onClick={() => handleApprove(request._id)}
// 									>
// 										<Check className="h-4 w-4 mr-1" />
// 										Approve
// 									</Button>
// 									<Button
// 										size="sm"
// 										variant="outline"
// 										className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/50"
// 										onClick={() => handleReject(request._id)}
// 									>
// 										<X className="h-4 w-4 mr-1" />
// 										Reject
// 									</Button>
// 								</div>
// 							)}
// 						</div>
// 					</div>
// 				</motion.div>
// 			))}
// 		</div>
// 	);
// }

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "react-hot-toast";
import { Check, X, Loader2, AlertCircle } from "lucide-react";

// RTK Query hooks
import {
	useGetMemberAffiliationRequestsQuery,
	useUpdateMemberAffiliationRequestMutation,
} from "@/redux/api/startupApi.js";

const DefaultAvatar =
	"https://res.cloudinary.com/drjt9guif/image/upload/v1723448166/TheCapitalHub/startUps/logos/viprylq9wb7e4qx6u8dt.webp";

export default function AffiliationRequests() {
	const [processingIds, setProcessingIds] = useState(new Set());

	// RTK Query hooks
	const {
		data: requestsData,
		isLoading,
		isError,
		error,
		refetch,
	} = useGetMemberAffiliationRequestsQuery();

	const [updateMemberAffiliationRequest] =
		useUpdateMemberAffiliationRequestMutation();

	const requests = requestsData?.data.requests || [];
	const pendingRequests = requests.filter((req) => req.status === "pending");

	const handleUpdateRequest = async (
		requestId,
		startUpId,
		status,
		memberName
	) => {
		if (processingIds.has(requestId)) return;

		try {
			setProcessingIds((prev) => new Set(prev).add(requestId));

			await updateMemberAffiliationRequest({
				startUpId,
				requestId,
				status,
			}).unwrap();

			toast.success(
				`${memberName}'s affiliation request has been ${
					status === "approved" ? "approved" : "rejected"
				}.`
			);

			// Refresh the requests
			refetch();
		} catch (error) {
			console.error("Failed to update request:", error);

			toast.error("Something went wrong. Please try again.");
		} finally {
			setProcessingIds((prev) => {
				const newSet = new Set(prev);
				newSet.delete(requestId);
				return newSet;
			});
		}
	};

	const handleApprove = (request) => {
		handleUpdateRequest(
			request._id,
			request.startUpId,
			"approved",
			`${request.memberId.firstName} ${request.memberId.lastName}`
		);
	};

	const handleReject = (request) => {
		handleUpdateRequest(
			request._id,
			request.startUpId,
			"rejected",
			`${request.memberId.firstName} ${request.memberId.lastName}`
		);
	};

	// Loading skeleton
	const RequestSkeleton = () => (
		<div className="bg-[var(--background-tertiary)] border-none rounded-lg p-4 shadow">
			<div className="flex items-center space-x-3 mb-4">
				<Skeleton className="h-12 w-12 rounded-full bg-gray-800" />
				<div className="space-y-2">
					<Skeleton className="h-4 w-32 bg-gray-800" />
					<Skeleton className="h-3 w-24 bg-gray-800" />
				</div>
			</div>
			<Skeleton className="h-16 w-full bg-gray-800 mb-4" />
			<div className="flex justify-between">
				<Skeleton className="h-6 w-16 bg-gray-800" />
				<div className="flex space-x-2">
					<Skeleton className="h-8 w-20 bg-gray-800" />
					<Skeleton className="h-8 w-20 bg-gray-800" />
				</div>
			</div>
		</div>
	);

	if (isLoading) {
		return (
			<div className="space-y-4">
				<RequestSkeleton />
				<RequestSkeleton />
			</div>
		);
	}

	if (isError) {
		return (
			<div className="flex flex-col items-center justify-center py-8">
				<AlertCircle className="h-12 w-12 text-red-500 mb-4" />
				<h3 className="text-lg font-semibold mb-2">Failed to Load Requests</h3>
				<p className="text-sm text-muted-foreground mb-4 text-center">
					{error?.data?.message ||
						"Something went wrong while loading affiliation requests."}
				</p>
				<Button
					variant="outline"
					onClick={refetch}
					className="cursor-pointer bg-transparent"
				>
					Try Again
				</Button>
			</div>
		);
	}

	if (requests.length === 0) {
		return (
			<div className="text-center py-8">
				<p className="text-muted-foreground">No pending affiliation requests</p>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			{requests.map((request) => {
				const isProcessing = processingIds.has(request._id);

				return (
					<motion.div
						key={request.requestId}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="bg-[var(--background-tertiary)] border-none rounded-lg p-4 shadow"
					>
						<div className="flex flex-col space-y-4">
							<div className="flex items-center space-x-3">
								<Avatar className="h-12 w-12 border-2 border-orange-500">
									<AvatarImage
										src={request.userDetails.profilePicture || DefaultAvatar}
										alt={`${request.userDetails.firstName}'s avatar`}
										className="h-full w-full object-cover"
									/>
									<AvatarFallback>
										{request.userDetails.firstName?.charAt(0)}
										{request.userDetails.lastName?.charAt(0)}
									</AvatarFallback>
								</Avatar>
								<div>
									<h4 className="font-medium">
										{request.userDetails.firstName}{" "}
										{request.userDetails.lastName}
									</h4>
									<p className="text-sm text-muted-foreground">
										{request.userDetails.email}
									</p>
								</div>
							</div>

							<div>
								<h5 className="font-medium">Role: {request.role}</h5>
								<p className="text-sm">{request.description}</p>
							</div>

							<div className="flex justify-between text-sm">
								<span>
									Start: {new Date(request.startDate).toLocaleDateString()}
								</span>
								<span>
									End: {new Date(request.endDate).toLocaleDateString()}
								</span>
							</div>

							<div className="flex justify-between items-center">
								<span className="px-2 py-1 text-xs rounded-full bg-yellow-500/20 text-yellow-500">
									{request.status}
								</span>

								{request.status === "pending" && (
									<div className="flex space-x-2">
										<Button
											size="sm"
											variant="outline"
											className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/50 cursor-pointer"
											onClick={() => handleApprove(request)}
											disabled={isProcessing}
										>
											{isProcessing ? (
												<Loader2 className="h-4 w-4 animate-spin" />
											) : (
												<>
													<Check className="h-4 w-4 mr-1" />
													Approve
												</>
											)}
										</Button>
										<Button
											size="sm"
											variant="outline"
											className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/50 cursor-pointer"
											onClick={() => handleReject(request)}
											disabled={isProcessing}
										>
											{isProcessing ? (
												<Loader2 className="h-4 w-4 animate-spin" />
											) : (
												<>
													<X className="h-4 w-4 mr-1" />
													Reject
												</>
											)}
										</Button>
									</div>
								)}
							</div>
						</div>
					</motion.div>
				);
			})}
		</div>
	);
}
