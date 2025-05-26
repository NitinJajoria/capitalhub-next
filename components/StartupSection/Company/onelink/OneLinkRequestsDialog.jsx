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
import { Check, X } from "lucide-react";
import toast from "react-hot-toast";

// Mock data - in a real app, this would come from an API
const mockRequests = [
	{
		id: "req1",
		user: {
			id: "user1",
			name: "Meet Dev",
			email: "dev.capitalhub@gmail.com",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		role: "Developer",
		description: "I worked on the frontend development of the platform",
		startDate: "2023-05-04",
		endDate: "2025-05-04",
		status: "pending",
	},
	{
		id: "req2",
		user: {
			id: "user2",
			name: "Sarah Johnson",
			email: "sarah.j@example.com",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		role: "Marketing Specialist",
		description: "Managed social media campaigns and content strategy",
		startDate: "2023-06-15",
		endDate: "2024-12-31",
		status: "pending",
	},
	{
		id: "req3",
		user: {
			id: "user3",
			name: "Alex Kumar",
			email: "alex.k@example.com",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		role: "Product Manager",
		description: "Led product development and roadmap planning",
		startDate: "2023-03-10",
		endDate: "2024-09-30",
		status: "approved",
	},
];

export default function OneLinkRequestsDialog({ open, onClose }) {
	const [requests, setRequests] = useState(mockRequests);

	const handleApprove = (requestId) => {
		// In a real app, this would be an API call
		setRequests((prev) =>
			prev.map((req) =>
				req.id === requestId ? { ...req, status: "approved" } : req
			)
		);

		toast.success("Request approved - the user now has access to your OneLink");
	};

	const handleReject = (requestId) => {
		// In a real app, this would be an API call
		setRequests((prev) =>
			prev.map((req) =>
				req.id === requestId ? { ...req, status: "rejected" } : req
			)
		);

		toast.error("Request rejected - the user's request has been denied");
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-xl border-white/20 bg-[var(--background-primary)]">
				<DialogHeader>
					<DialogTitle>OneLink Access Requests</DialogTitle>
				</DialogHeader>

				<div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
					{requests.length === 0 ? (
						<div className="text-center py-8 text-muted-foreground">
							<p>No pending requests</p>
						</div>
					) : (
						requests.map((request) => (
							<div
								key={request.id}
								className="border border-white/20 rounded-lg p-4 space-y-3 bg-[var(--background-tertiary)]"
							>
								<div className="flex items-center space-x-3">
									<Avatar>
										<AvatarImage
											src={request.user.avatar || "/placeholder.svg"}
											alt={request.user.name}
										/>
										<AvatarFallback>
											{request.user.name.charAt(0)}
										</AvatarFallback>
									</Avatar>
									<div className="flex-1 min-w-0">
										<p className="font-medium truncate">{request.user.name}</p>
										<p className="text-sm text-muted-foreground truncate">
											{request.user.email}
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
										{request.status.charAt(0).toUpperCase() +
											request.status.slice(1)}
									</Badge>
								</div>

								<div className="space-y-1">
									<p className="text-sm font-medium">Role: {request.role}</p>
									<p className="text-sm text-muted-foreground">
										{request.description}
									</p>
									<div className="flex justify-between text-xs text-muted-foreground">
										<span>
											Start: {new Date(request.startDate).toLocaleDateString()}
										</span>
										<span>
											End: {new Date(request.endDate).toLocaleDateString()}
										</span>
									</div>
								</div>

								{request.status === "pending" && (
									<div className="flex space-x-2 pt-2">
										<Button
											size="sm"
											className="flex-1 bg-green-500 hover:bg-green-600 text-white cursor-pointer"
											onClick={() => handleApprove(request.id)}
										>
											<Check className="mr-2 h-4 w-4" />
											Approve
										</Button>
										<Button
											size="sm"
											variant="outline"
											className="flex-1 border-red-500 text-red-500 hover:bg-red-500/20 hover:text-white cursor-pointer"
											onClick={() => handleReject(request.id)}
										>
											<X className="mr-2 h-4 w-4" />
											Reject
										</Button>
									</div>
								)}
							</div>
						))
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
