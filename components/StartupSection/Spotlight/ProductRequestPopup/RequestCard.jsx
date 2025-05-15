"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle, XCircle, Eye, Pencil, MessageSquare } from "lucide-react";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

export default function RequestCard({
	request,
	isAdmin,
	showRemarkInput,
	remarkText,
	setRemarkText,
	pendingAction,
	onShowRemark,
	onSubmitWithRemark,
	onEditProduct,
	onCancelRemark,
}) {
	// Helper functions
	const getMonthName = (monthNumber) => {
		const months = [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December",
		];
		return months[monthNumber - 1];
	};

	const getStatusColor = (status) => {
		switch (status) {
			case "pending":
				return "bg-amber-100 text-amber-800 hover:bg-amber-200";
			case "approved":
				return "bg-emerald-100 text-emerald-800 hover:bg-emerald-200";
			case "rejected":
				return "bg-rose-100 text-rose-800 hover:bg-rose-200";
			default:
				return "bg-slate-100 text-slate-800 hover:bg-slate-200";
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			transition={{ duration: 0.3 }}
			className="rounded-lg border-none bg-[#1a1a1a] text-card-foreground shadow-sm overflow-hidden"
		>
			<div className="flex items-center justify-between p-4 border-b border-white/20">
				<div className="flex items-center gap-3">
					<Avatar className="h-10 w-10">
						<AvatarImage
							src={request.requester?.profilePicture || "/placeholder.svg"}
							alt="Profile"
						/>
						<AvatarFallback>
							{request.requester?.firstName?.charAt(0)}
							{request.requester?.lastName?.charAt(0)}
						</AvatarFallback>
					</Avatar>
					<div>
						<h3 className="font-medium">{`${
							request.requester?.firstName || ""
						} ${request.requester?.lastName || ""}`}</h3>
						<div className="flex items-center text-sm text-muted-foreground gap-2">
							<span>
								{getMonthName(request.month)} {request.year}
							</span>
							{request.isResubmission && (
								<Badge variant="outline" className="text-xs py-0 h-5">
									Resubmission
								</Badge>
							)}
							<span className="inline-block h-1 w-1 rounded-full bg-muted-foreground"></span>
							<span>
								Submitted on {new Date(request.createdAt).toLocaleDateString()}
							</span>
						</div>
					</div>
				</div>
				<Badge className={getStatusColor(request.requestStatus)}>
					{request.requestStatus.charAt(0).toUpperCase() +
						request.requestStatus.slice(1)}
				</Badge>
			</div>

			<div className="p-4">
				<div className="flex gap-4">
					<div className="h-16 w-16 flex-shrink-0 rounded-md border-none bg-muted flex items-center justify-center overflow-hidden">
						<img
							src={request.productId?.logo || "/placeholder.svg"}
							alt="Logo"
							className="h-full w-full object-cover"
						/>
					</div>
					<div className="flex-1">
						<h3 className="text-lg font-semibold">
							{request.productId?.title}
						</h3>
						<p className="text-sm text-muted-foreground mb-2">
							{request.productId?.tagline}
						</p>
						<div className="flex flex-wrap gap-1.5">
							{request.productId?.tags?.map((tag, idx) => (
								<Badge key={idx} variant="secondary" className="text-xs">
									{tag}
								</Badge>
							))}
							{request.productId?.industry && (
								<Badge key="industry" variant="outline" className="text-xs">
									{request.productId.industry}
								</Badge>
							)}
						</div>
					</div>
					{isAdmin && request.requestStatus === "pending" && (
						<div className="flex flex-col gap-2">
							<TooltipProvider>
								<Tooltip>
									<TooltipTrigger asChild>
										<Button
											variant="outline"
											size="sm"
											onClick={() =>
												window.open(
													`/startup-spotlight/product/${request.productId?._id}`,
													"_blank"
												)
											}
											className="gap-1.5"
										>
											<Eye className="h-4 w-4" />
											<span className="hidden sm:inline">View</span>
										</Button>
									</TooltipTrigger>
									<TooltipContent>View product details</TooltipContent>
								</Tooltip>
							</TooltipProvider>

							<TooltipProvider>
								<Tooltip>
									<TooltipTrigger asChild>
										<Button
											variant="outline"
											size="sm"
											onClick={() =>
												onEditProduct({
													...request.productId,
													requestId: request._id,
												})
											}
											className="gap-1.5"
										>
											<Pencil className="h-4 w-4" />
											<span className="hidden sm:inline">Edit</span>
										</Button>
									</TooltipTrigger>
									<TooltipContent>Edit product details</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						</div>
					)}
				</div>
			</div>

			{/* Remarks section */}
			{request.remarkText && (
				<div className="px-4 py-3 bg-muted/50 border-t border-white/20">
					<h4 className="text-sm font-medium mb-1">Remarks from Admin:</h4>
					<div className="text-sm text-muted-foreground">
						{request.remarkText.split("\n").map((line, index) => (
							<p key={index} className="mb-1 last:mb-0">
								{line}
							</p>
						))}
					</div>
				</div>
			)}

			{/* Submission History */}
			{request.productId?.monthlySubmissions &&
				request.productId.monthlySubmissions.length > 0 && (
					<div className="px-4 py-3 border-t border-white/20">
						<h4 className="text-sm font-medium mb-2">Submission History</h4>
						<div className="relative pl-4 border-l-2 border-muted space-y-2">
							{request.productId.monthlySubmissions.map((submission, index) => {
								const statusClass =
									{
										pending: "bg-yellow-500",
										approved: "bg-green-500",
										rejected: "bg-red-500",
									}[submission.status] || "bg-gray-500";

								return (
									<div key={index} className="flex items-center gap-3">
										<div
											className={`absolute left-[-5px] h-2.5 w-2.5 rounded-full ${statusClass}`}
										></div>
										<span className="text-sm">
											{getMonthName(submission.month)} {submission.year}
										</span>
										<Badge
											variant="outline"
											className={`text-xs ${getStatusColor(submission.status)}`}
										>
											{submission.status.charAt(0).toUpperCase() +
												submission.status.slice(1)}
										</Badge>
										{submission.stageRank && (
											<span className="text-xs text-muted-foreground">
												{submission.stageRank.stage} Stage • Rank #
												{submission.stageRank.rank}
											</span>
										)}
									</div>
								);
							})}
						</div>
					</div>
				)}

			{/* Admin Actions */}
			{isAdmin && request.requestStatus === "pending" && (
				<>
					{!showRemarkInput ? (
						<div className="p-4 border-t flex flex-wrap gap-2">
							<Button
								variant="default"
								className="bg-emerald-600 hover:bg-emerald-700 gap-1.5"
								onClick={() => onShowRemark(request._id, "approved")}
							>
								<CheckCircle className="h-4 w-4" />
								Approve
							</Button>
							<Button
								variant="destructive"
								className="gap-1.5"
								onClick={() => onShowRemark(request._id, "rejected")}
							>
								<XCircle className="h-4 w-4" />
								Reject
							</Button>
							<Button
								variant="outline"
								className="gap-1.5 ml-auto"
								onClick={() => onShowRemark(request._id, null)}
							>
								<MessageSquare className="h-4 w-4" />
								Add Remark
							</Button>
						</div>
					) : (
						<AnimatePresence>
							<motion.div
								initial={{ height: 0, opacity: 0 }}
								animate={{ height: "auto", opacity: 1 }}
								exit={{ height: 0, opacity: 0 }}
								transition={{ duration: 0.2 }}
								className="p-4 border-t"
							>
								<Textarea
									value={remarkText}
									onChange={(e) => setRemarkText(e.target.value)}
									placeholder="Add your remark here (optional)"
									className="min-h-[100px] mb-3"
								/>
								<div className="flex justify-end gap-2">
									<Button variant="outline" onClick={onCancelRemark}>
										Cancel
									</Button>
									{pendingAction && (
										<Button
											variant={
												pendingAction === "approved" ? "default" : "destructive"
											}
											className={
												pendingAction === "approved"
													? "bg-emerald-600 hover:bg-emerald-700"
													: ""
											}
											onClick={onSubmitWithRemark}
										>
											{pendingAction === "approved" ? "Approve" : "Reject"} with
											Remark
										</Button>
									)}
									{!pendingAction && (
										<Button
											onClick={onSubmitWithRemark}
											disabled={!remarkText.trim()}
										>
											Add Remark
										</Button>
									)}
								</div>
							</motion.div>
						</AnimatePresence>
					)}
				</>
			)}
		</motion.div>
	);
}
