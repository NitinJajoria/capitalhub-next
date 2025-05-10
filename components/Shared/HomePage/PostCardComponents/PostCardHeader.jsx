"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CheckCircle, MapPin, MoreVertical, CheckCheck } from "lucide-react";
import { motion } from "framer-motion";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";

export default function PostCardHeader({
	author,
	verified = false,
	location,
	position,
	timeAgo,
	pageTheme = "startup",
}) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	return (
		<motion.div
			className="p-4 flex items-start"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.2 }}
		>
			<Avatar className="h-12 w-12 mr-3">
				<AvatarImage src={Avatar1.src} alt={author} />
				<AvatarFallback>{author?.substring(0, 2)}</AvatarFallback>
			</Avatar>

			<div className="flex-1">
				<div className="flex items-center gap-1">
					<h3 className="font-semibold">{author}</h3>
					{verified && (
						<CheckCircle
							className={`h-4 w-4 text-${themeColor}-500`}
							// fill="currentColor"
						/>
					)}
					<Button
						variant="ghost"
						size="sm"
						className={`ml-1 h-6 text-${themeColor}-500 hover:text-${themeColor}-600 hover:bg-transparent px-2`}
					>
						Follow
					</Button>
				</div>

				<div className="flex gap-2 items-center text-xs text-muted-foreground mt-1">
					{position && (
						<p className="text-xs text-muted-foreground">{position}</p>
					)}

					{location && (
						<div className="flex items-center mr-2">
							<MapPin className="h-3 w-3 mr-1" />
							<span>{location}</span>
						</div>
					)}
					<span>{timeAgo}</span>
				</div>
			</div>

			{/* <DropdownMenu>
				<DropdownMenuTrigger asChild className="focus:outline-none">
					<Button
						variant="ghost"
						size="icon"
						className="h-8 w-8 border-none focus:outline-none"
					>
						<MoreVertical className="h-4 w-4" />
						<span className="sr-only">More options</span>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					align="end"
					className="bg-[var(--background-secondary)] border-none relative z-10 text-center"
				>
					<DropdownMenuItem>Save post</DropdownMenuItem>
					<DropdownMenuItem>Hide post</DropdownMenuItem>
					<DropdownMenuItem>Report</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu> */}
		</motion.div>
	);
}
