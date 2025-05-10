"use client";

import React from "react";
import { CiImageOn, CiVideoOn } from "react-icons/ci";
import { BiPoll } from "react-icons/bi";
import { FiFile } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * Component for post creation media toolbar using shadcn/ui tooltips
 */
const MediaToolbar = ({
	onImageClick,
	onVideoClick,
	onDocumentClick,
	onPollClick,
	isInvestor,
}) => {
	// Define hover style based on user type
	const getHoverClass = () =>
		isInvestor ? "hover:bg-lime-500" : "hover:bg-orange-500";

	return (
		<TooltipProvider>
			<div className="flex gap-2">
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`rounded-full ${getHoverClass()}`}
							onClick={onImageClick}
						>
							<CiImageOn className="h-5 w-5" />
						</Button>
					</TooltipTrigger>
					<TooltipContent>
						<p>Images</p>
					</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`rounded-full ${getHoverClass()}`}
							onClick={onVideoClick}
						>
							<CiVideoOn className="h-5 w-5" />
						</Button>
					</TooltipTrigger>
					<TooltipContent>
						<p>Video</p>
					</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`rounded-full ${getHoverClass()}`}
							onClick={onDocumentClick}
						>
							<FiFile className="h-5 w-5" />
						</Button>
					</TooltipTrigger>
					<TooltipContent>
						<p>Document</p>
					</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`rounded-full ${getHoverClass()}`}
							onClick={onPollClick}
						>
							<BiPoll className="h-5 w-5" />
						</Button>
					</TooltipTrigger>
					<TooltipContent>
						<p>Poll</p>
					</TooltipContent>
				</Tooltip>
			</div>
		</TooltipProvider>
	);
};

export default MediaToolbar;
