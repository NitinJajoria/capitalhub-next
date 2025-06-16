"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function LeaveCommunityDialog({
	isOpen,
	onClose,
	onConfirm,
	communityName,
	isLeaving,
}) {
	const [reason, setReason] = useState("");

	const handleConfirm = () => {
		onConfirm(reason);
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md bg-[var(--background-primary)] border-white/20">
				<DialogHeader>
					<motion.div
						initial={{ scale: 0.8, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						className="mx-auto mb-4 h-12 w-12 rounded-full bg-[var(--background-secondary)] flex items-center justify-center"
					>
						<AlertTriangle className="h-6 w-6 text-amber-600" />
					</motion.div>
					<DialogTitle>Leave Community</DialogTitle>
					<DialogDescription>
						Are you sure you want to leave{" "}
						<span className="font-medium">{communityName}</span>? You'll lose
						access to all community content and discussions.
					</DialogDescription>
				</DialogHeader>

				<div className="space-y-4 py-2">
					<div className="space-y-2">
						<Label htmlFor="reason">Reason for leaving (optional)</Label>
						<Textarea
							id="reason"
							placeholder="Please share why you're leaving..."
							value={reason}
							onChange={(e) => setReason(e.target.value)}
							rows={3}
							className="border-white/20 bg-[var(--background-secondary)] focus-visible:ring-1 focus-visible:ring-orange-500"
						/>
					</div>
				</div>

				<DialogFooter className="flex space-x-2 sm:justify-end">
					<Button variant="outline" onClick={onClose} className="w-fit bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer border-white/20">
						Cancel
					</Button>
					<Button
						variant="destructive"
						onClick={handleConfirm}
						disabled={isLeaving}
						className="w-fit bg-orange-500 hover:bg-orange-600 cursor-pointer border-white/20"
					>
						{isLeaving ? "Leaving..." : "Leave Community"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
