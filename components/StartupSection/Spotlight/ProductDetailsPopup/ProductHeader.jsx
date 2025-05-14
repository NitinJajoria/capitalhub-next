"use client";

import Image from "next/image";
import {
	Calendar,
	ThumbsUp,
	ThumbsDown,
	MessageSquare,
	Share2,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatDistanceToNow } from "date-fns";

export default function ProductHeader({
	product,
	onUpvote,
	onDownvote,
	onShare,
}) {
	if (!product) return null;

	const {
		name,
		logo,
		tagline,
		founder,
		launchDate,
		votes,
		commentCount,
		shares,
	} = product;

	return (
		<div className="bg-linear-to-r from-[#3f8cff14] to-[#e7817514] text-white p-6">
			<div className="flex flex-col md:flex-row md:items-center gap-4">
				{/* Product Logo and Title */}
				<div className="flex items-center flex-1 gap-4 bg-[#0003] rounded-lg">
					<div className="w-25 h-25 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
						<Image
							src={logo || "/placeholder.svg?height=64&width=64"}
							alt={name}
							width={100}
							height={100}
							className="w-full h-full object-cover"
						/>
					</div>
					<div>
						<h1 className="text-2xl font-bold">{name}</h1>
						{tagline && <p className="text-gray-400">{tagline}</p>}
						{/* Founder Info */}
						{/* {founder && (
							<div className="flex items-center">
								<div className="text-sm text-gray-400 mr-2">Founder:</div>
								<div className="flex items-center">
									<Avatar className="h-6 w-6 mr-2">
										<AvatarImage
											src={founder.avatar || "/placeholder.svg"}
											alt={founder.name}
										/>
										<AvatarFallback>{founder.name.charAt(0)}</AvatarFallback>
									</Avatar>
									<span className="text-sm font-medium">{founder.name}</span>
								</div>
							</div>
						)} */}
					</div>
				</div>

				{/* Metrics */}
				<div className="h-[100px] flex flex-1 flex-wrap gap-4 mt-4 md:mt-0">
					<div className="flex flex-1 flex-col items-center justify-center p-4 bg-[#0003] rounded-lg">
						<div className="text-gray-400 text-xs mb-1 flex items-center">
							<Calendar className="h-3 w-3 mr-1" />
							Launched
						</div>
						<div className="text-sm font-medium">
							{launchDate
								? formatDistanceToNow(new Date(launchDate), { addSuffix: true })
								: "N/A"}
						</div>
					</div>

					<div className="flex flex-1 items-center gap-2  p-4 bg-[#0003] rounded-lg">
						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button
										variant="ghost"
										size="sm"
										className={`rounded-full ${
											votes.userVoted === "up"
												? "bg-green-900/30 text-green-500"
												: ""
										}`}
										onClick={onUpvote}
									>
										<ThumbsUp className="h-4 w-4 mr-1" />
										<span>{votes.upvotes}</span>
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Upvote</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>

						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button
										variant="ghost"
										size="sm"
										className={`rounded-full ${
											votes.userVoted === "down"
												? "bg-red-900/30 text-red-500"
												: ""
										}`}
										onClick={onDownvote}
									>
										<ThumbsDown className="h-4 w-4 mr-1" />
										<span>{votes.downvotes}</span>
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>Downvote</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>
					</div>

					<div className="flex flex-1 flex-col items-center justify-center p-4 bg-[#0003] rounded-lg">
						<div className="text-gray-400 text-xs mb-1 flex items-center">
							<MessageSquare className="h-3 w-3 mr-1" />
							Comments
						</div>
						<div className="text-sm font-medium">{commentCount}</div>
					</div>

					<div className="flex flex-1 flex-col items-center justify-center  p-4 bg-[#0003] rounded-lg">
						<div className="text-gray-400 text-xs mb-1 flex items-center">
							<Share2 className="h-3 w-3 mr-1" />
							Shares
						</div>
						<div className="text-sm font-medium">{shares}</div>
					</div>
				</div>
			</div>
		</div>
	);
}
