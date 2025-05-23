"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Check, X } from "lucide-react";

const DefaultAvatar =
	"https://res.cloudinary.com/drjt9guif/image/upload/v1723448166/TheCapitalHub/startUps/logos/viprylq9wb7e4qx6u8dt.webp";

// Mock data - in a real app, this would come from an API
const mockRequests = [
	{
		_id: "req1",
		memberId: {
			_id: "user1",
			firstName: "Meet",
			lastName: "Dev",
			email: "dev.capitalhub@gmail.com",
			profilePicture: DefaultAvatar,
		},
		role: "Developer",
		description: "I worked on the frontend development of the platform",
		startDate: "2023-05-04",
		endDate: "2025-05-04",
		status: "pending",
	},
	{
		_id: "req2",
		memberId: {
			_id: "user2",
			firstName: "Sarah",
			lastName: "Johnson",
			email: "sarah.j@example.com",
			profilePicture: DefaultAvatar,
		},
		role: "Marketing Specialist",
		description: "Managed social media campaigns and content strategy",
		startDate: "2023-06-15",
		endDate: "2024-12-31",
		status: "pending",
	},
	{
		_id: "req3",
		memberId: {
			_id: "user3",
			firstName: "Alex",
			lastName: "Kumar",
			email: "alex.k@example.com",
			profilePicture: DefaultAvatar,
		},
		role: "Product Manager",
		description: "Led product development and roadmap planning",
		startDate: "2023-03-10",
		endDate: "2024-09-30",
		status: "approved",
	},
];

export default function AffiliationRequests() {
	const [requests, setRequests] = useState(mockRequests);

	const handleApprove = (requestId) => {
		// In a real app, this would be an API call
		setRequests(
			requests.map((req) =>
				req._id === requestId ? { ...req, status: "approved" } : req
			)
		);
	};

	const handleReject = (requestId) => {
		// In a real app, this would be an API call
		setRequests(
			requests.map((req) =>
				req._id === requestId ? { ...req, status: "rejected" } : req
			)
		);
	};

	return (
		<div className="space-y-4">
			{requests.map((request) => (
				<motion.div
					key={request._id}
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					className="bg-[var(--background-tertiary)] border-none rounded-lg p-4 shadow"
				>
					<div className="flex flex-col space-y-4">
						<div className="flex items-center space-x-3">
							<Avatar className="h-12 w-12 border-2 border-orange-500">
								<AvatarImage
									src={request.memberId.profilePicture || DefaultAvatar}
									alt={`${request.memberId.firstName}'s avatar`}
									className="h-full w-full object-cover"
								/>
								<AvatarFallback>
									{request.memberId.firstName?.charAt(0)}
									{request.memberId.lastName?.charAt(0)}
								</AvatarFallback>
							</Avatar>
							<div>
								<h4 className="font-medium">
									{request.memberId.firstName} {request.memberId.lastName}
								</h4>
								<p className="text-sm text-muted-foreground">
									{request.memberId.email}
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
							<span>End: {new Date(request.endDate).toLocaleDateString()}</span>
						</div>

						<div className="flex justify-between items-center">
							<span
								className={`px-2 py-1 text-xs rounded-full ${
									request.status === "pending"
										? "bg-yellow-500/20 text-yellow-500"
										: request.status === "approved"
										? "bg-green-500/20 text-green-500"
										: "bg-red-500/20 text-red-500"
								}`}
							>
								{request.status.charAt(0).toUpperCase() +
									request.status.slice(1)}
							</span>

							{request.status === "pending" && (
								<div className="flex space-x-2">
									<Button
										size="sm"
										variant="outline"
										className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/50"
										onClick={() => handleApprove(request._id)}
									>
										<Check className="h-4 w-4 mr-1" />
										Approve
									</Button>
									<Button
										size="sm"
										variant="outline"
										className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/50"
										onClick={() => handleReject(request._id)}
									>
										<X className="h-4 w-4 mr-1" />
										Reject
									</Button>
								</div>
							)}
						</div>
					</div>
				</motion.div>
			))}
		</div>
	);
}
