"use client";

import { useState } from "react";
import {
	Dialog,
	DialogOverlay,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function ConnectPopup({ open, onClose, userData }) {
	const [message, setMessage] = useState("");
	const [sending, setSending] = useState(false);
	const [sent, setSent] = useState(false);

	const handleSendRequest = () => {
		setSending(true);

		// Simulate API call
		setTimeout(() => {
			setSending(false);
			setSent(true);

			// Reset after showing success
			setTimeout(() => {
				setSent(false);
				setMessage("");
				onClose();
			}, 2000);
		}, 1500);
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogOverlay
				className="bg-black/50 backdrop-blur-sm"
				as={motion.div}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
			/>
			<DialogContent className="sm:max-w-xl bg-[var(--background-primary)] border-none">
				<DialogHeader>
					<DialogTitle>
						{sent ? (
							<div className="flex items-center text-green-500">
								<Check className="h-5 w-5 mr-2" />
								Connection Request Sent
							</div>
						) : (
							`Connect with ${userData?.firstName} ${userData?.lastName}`
						)}
					</DialogTitle>
				</DialogHeader>

				{!sent && (
					<>
						<div className="mt-4">
							<p className="text-sm text-muted-foreground mb-4">
								Add a personal note to your connection request. This can help{" "}
								{userData?.firstName} recognize you or understand why you'd like
								to connect.
							</p>

							<Textarea
								placeholder={`Hi ${userData?.firstName}, I'd like to connect with you...`}
								value={message}
								onChange={(e) => setMessage(e.target.value)}
								className="min-h-[120px] bg-[var(--background-secondary)] border-white/20 focus:border-orange-500 focus-visible:outline-hidden focus-visible:ring-0"
							/>
						</div>

						<DialogFooter className="mt-4">
							<Button
								variant="outline"
								onClick={onClose}
								disabled={sending}
								className="border border-white/20 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
							>
								Cancel
							</Button>
							<Button
								onClick={handleSendRequest}
								disabled={sending}
								className="border border-white/20 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
							>
								{sending ? "Sending..." : "Send Connection Request"}
							</Button>
						</DialogFooter>
					</>
				)}
			</DialogContent>
		</Dialog>
	);
}
