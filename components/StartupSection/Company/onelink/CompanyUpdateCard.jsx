"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import {
	Heart,
	MessageSquare,
	Trash2,
	MoreHorizontal,
	Play,
} from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function CompanyUpdateCard({ update, onDelete }) {
	const [showDeleteDialog, setShowDeleteDialog] = useState(false);
	const [showMediaDialog, setShowMediaDialog] = useState(false);
	const [liked, setLiked] = useState(false);

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return date.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	const handleLike = () => {
		setLiked(!liked);
	};

	const handleDelete = () => {
		setShowDeleteDialog(false);
		onDelete();
	};

	return (
		<>
			<Card className="w-[300px] flex-shrink-0 border-white/20 bg-[var(--background-tertiary)]">
				<CardContent className="p-4">
					<div className="flex justify-between items-start mb-3">
						<div className="flex items-center space-x-2">
							<Avatar className="h-8 w-8">
								<AvatarImage
									src="/placeholder.svg?height=32&width=32"
									alt="Company"
								/>
								<AvatarFallback>CO</AvatarFallback>
							</Avatar>
							<div>
								<p className="text-sm font-medium">Company Update</p>
								<p className="text-xs text-muted-foreground">
									{formatDate(update.createdAt)}
								</p>
							</div>
						</div>
						<DropdownMenu>
							<DropdownMenuTrigger asChild className="cursor-pointer">
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 cursor-pointer"
								>
									<MoreHorizontal className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent
								align="end"
								className="border-white/20 bg-[var(--background-tertiary)]"
							>
								<DropdownMenuItem
									onClick={() => setShowDeleteDialog(true)}
									className="text-red-500 cursor-pointer"
								>
									<Trash2 className="mr-2 h-4 w-4" />
									Delete
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>

					<p className="text-sm mb-3 line-clamp-4">{update.description}</p>

					{update.image && (
						<div
							className="relative h-32 w-full bg-muted rounded-md mb-3 cursor-pointer overflow-hidden"
							onClick={() => setShowMediaDialog(true)}
						>
							<img
								src={update.image || "/placeholder.svg"}
								alt="Update"
								className="h-full w-full object-cover"
							/>
						</div>
					)}

					{update.video && (
						<div
							className="relative h-32 w-full bg-muted rounded-md mb-3 cursor-pointer overflow-hidden flex items-center justify-center"
							onClick={() => setShowMediaDialog(true)}
						>
							<div className="absolute inset-0 bg-black/50 flex items-center justify-center">
								<Play className="h-12 w-12 text-white" />
							</div>
							<span className="text-white font-medium">Play Video</span>
						</div>
					)}
				</CardContent>
				<CardFooter className="p-4 pt-0 flex justify-between">
					<Button
						variant="ghost"
						size="sm"
						className={`text-xs ${
							liked ? "text-red-500" : "text-muted-foreground"
						}`}
						// onClick={handleLike}
					>
						<Heart className="mr-1 h-4 w-4" />
						{update.likes?.length || 0}{" "}
						{update.likes?.length === 1 ? "Like" : "Likes"}
					</Button>
					<Button
						variant="ghost"
						size="sm"
						className="text-xs text-muted-foreground"
					>
						<MessageSquare className="mr-1 h-4 w-4" />
						Comment
					</Button>
				</CardFooter>
			</Card>

			{/* Delete Confirmation Dialog */}
			<Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
				<DialogContent className="sm:max-w-md border-white/20 bg-[var(--background-tertiary)]">
					<DialogHeader>
						<DialogTitle>Delete Company Update</DialogTitle>
					</DialogHeader>
					<p>
						Are you sure you want to delete this company update? This action
						cannot be undone.
					</p>
					<DialogFooter>
						<Button
							variant="destructive"
							onClick={() => setShowDeleteDialog(false)}
							className="bg-[var(--background-primary)] hover:bg-[var(--background-secondary)] cursor-pointer mr-4"
						>
							Cancel
						</Button>
						<Button
							variant="destructive"
							onClick={handleDelete}
							className="bg-orange-500/50 hover:bg-orange-500 cursor-pointer"
						>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Media Preview Dialog */}
			<Dialog open={showMediaDialog} onOpenChange={setShowMediaDialog}>
				<DialogContent className="sm:max-w-[700px] border-white/20 bg-[var(--background-tertiary)]">
					<DialogHeader>
						<DialogTitle>Company Update</DialogTitle>
					</DialogHeader>
					<div className="py-4">
						<p className="mb-4">{update.description}</p>
						{update.image && (
							<div className="w-full rounded-md overflow-hidden">
								<img
									src={update.image || "/placeholder.svg"}
									alt="Update"
									className="w-full object-contain max-h-[400px]"
								/>
							</div>
						)}
						{update.video && (
							<div className="w-full rounded-md overflow-hidden bg-black aspect-video flex items-center justify-center">
								<Play className="h-16 w-16 text-white opacity-70" />
							</div>
						)}
					</div>
					<DialogFooter>
						<Button
							variant="secondary"
							onClick={() => setShowMediaDialog(false)}
              className="bg-orange-500/50 hover:bg-orange-500 cursor-pointer"
						>
							Close
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
