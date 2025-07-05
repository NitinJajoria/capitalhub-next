"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "react-hot-toast";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";
import {
	useGetRecommendationsQuery,
	useSendConnectionRequestMutation,
} from "@/redux/api/connectionApi.js";
import { Loader2, UserPlus } from "lucide-react";

export default function RecommendationCard() {
	const { currentSection, highlightColor } = useCurrentSection();

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);
	const userId = currentUser?._id;

	// Track which users have pending connection requests
	const [pendingRequests, setPendingRequests] = useState(new Set());

	// RTK Query hooks
	const {
		data: recommendationsData,
		isLoading,
		isError,
		error,
		refetch,
	} = useGetRecommendationsQuery(userId, {
		skip: !userId, // Skip query if no user ID
	});

	const [sendConnectionRequest, { isLoading: isSendingRequest }] =
		useSendConnectionRequestMutation();

	const recommendations = recommendationsData?.data || [];

	const handleConnect = async (otherUserId, userName) => {
		if (!otherUserId || pendingRequests.has(otherUserId)) return;

		try {
			// Add to pending requests to prevent multiple clicks
			setPendingRequests((prev) => new Set(prev).add(otherUserId));

			const result = await sendConnectionRequest(otherUserId).unwrap();

			toast.success(`Your connection request has been sent to ${userName}.`);
		} catch (error) {
			console.error("Failed to send connection request:", error);

			// Remove from pending requests on error
			setPendingRequests((prev) => {
				const newSet = new Set(prev);
				newSet.delete(otherUserId);
				return newSet;
			});

			toast.error("Something went wrong. Please try again.");
		}
	};

	// Loading skeleton
	if (isLoading) {
		return (
			<motion.div
				className="border border-[var(--background-secondary)] rounded-lg overflow-hidden"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, delay: 0.3 }}
			>
				<div className="p-4">
					<h2 className="text-xl font-bold">Recommendations</h2>
				</div>
				<div className="p-4 bg-[var(--background-secondary)]">
					<div className="space-y-3">
						{[...Array(5)].map((_, index) => (
							<div
								key={index}
								className="flex items-center justify-between p-2"
							>
								<div className="flex items-center gap-2">
									<Skeleton className="h-12 w-12 rounded-full" />
									<div className="space-y-1">
										<Skeleton className="h-4 w-24" />
										<Skeleton className="h-3 w-20" />
									</div>
								</div>
								<Skeleton className="h-8 w-16 rounded-full" />
							</div>
						))}
					</div>
				</div>
			</motion.div>
		);
	}

	// Error state
	if (isError) {
		return (
			<motion.div
				className="border border-[var(--background-tertiary)] rounded-lg overflow-hidden"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, delay: 0.3 }}
			>
				<div className="p-4">
					<h2 className="text-xl font-bold">Recommendations</h2>
				</div>
				<div className="p-4 bg-[var(--background-tertiary)]">
					<div className="text-center py-8">
						<p className="text-muted-foreground mb-4">
							Failed to load recommendations
						</p>
						<Button variant="outline" onClick={() => refetch()} size="sm">
							Try Again
						</Button>
					</div>
				</div>
			</motion.div>
		);
	}

	// Empty state
	if (!recommendations.length) {
		return (
			<motion.div
				className="border border-[var(--background-tertiary)] rounded-lg overflow-hidden"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, delay: 0.3 }}
			>
				<div className="p-4">
					<h2 className="text-xl font-bold">Recommendations</h2>
				</div>
				<div className="p-4 bg-[var(--background-tertiary)]">
					<div className="text-center py-8">
						<UserPlus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
						<p className="text-muted-foreground">
							No recommendations available at the moment
						</p>
					</div>
				</div>
			</motion.div>
		);
	}

	return (
		<motion.div
			className="border border-[var(--background-tertiary)] rounded-lg overflow-hidden"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, delay: 0.3 }}
		>
			<div className="p-4">
				<h2 className="text-xl font-bold">Recommendations ({recommendations.length})</h2>
			</div>

			<div className="p-4 bg-[var(--background-tertiary)]">
				<div className="space-y-3">
					{recommendations.slice(0, 5	).map((person) => {
						const isRequestPending = pendingRequests.has(person._id);

						return (
							<div
								key={person._id}
								className="flex items-center justify-between p-2 rounded-lg hover:bg-[var(--background-secondary)] hover:opacity-90 cursor-pointer"
							>
								<div className="flex items-center gap-2">
									<Avatar className="h-12 w-12">
										<AvatarImage
											src={person.profilePicture || person.avatar}
											alt={
												person.name || `${person.firstName} ${person.lastName}`
											}
										/>
										<AvatarFallback>
											{person.name
												? person.name.substring(0, 2).toUpperCase()
												: `${person.firstName?.[0] || ""}${
														person.lastName?.[0] || ""
												  }`.toUpperCase()}
										</AvatarFallback>
									</Avatar>
									<div>
										<p className="text-base font-medium">
											{person.name ||
												`${person.firstName || ""} ${
													person.lastName || ""
												}`.trim()}
										</p>
										{(person.role || person.jobTitle || person.profession) && (
											<p className="text-xs text-muted-foreground">
												{person.role || person.jobTitle || person.profession}
											</p>
										)}
										{person.company && (
											<p className="text-xs text-muted-foreground">
												at {person.company}
											</p>
										)}
									</div>
								</div>

								<Button
									variant="default"
									size="sm"
									className={`rounded-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer min-w-[80px]`}
									onClick={() =>
										handleConnect(
											person._id,
											person.name ||
												`${person.firstName || ""} ${
													person.lastName || ""
												}`.trim()
										)
									}
									disabled={isRequestPending || isSendingRequest}
								>
									{isRequestPending ? (
										<>
											<Loader2 className="h-4 w-4 mr-1 animate-spin" />
											Sending...
										</>
									) : (
										"Connect"
									)}
								</Button>
							</div>
						);
					})}
				</div>
			</div>
		</motion.div>
	);
}
