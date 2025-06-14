"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";

export default function JoinWhatsAppDialog({ isOpen, onClose, onJoin }) {
	const [phoneNumber, setPhoneNumber] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!phoneNumber.trim()) {
			setError("Please enter a phone number");
			toast.error("Please enter a phone number");
			return;
		}

		if (!/^\d{10}$/.test(phoneNumber)) {
			setError("Please enter a valid 10-digit phone number");
			toast.error("Please enter a valid 10-digit phone number");
			return;
		}

		setIsLoading(true);
		setError("");

		try {
			await onJoin(phoneNumber);
			setPhoneNumber("");
			onClose();
		} catch (error) {
			setError("Failed to join. Please try again.");
			toast.error("Failed to join. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2">
						<MessageCircle className="h-5 w-5 text-green-600" />
						Join WhatsApp Group
					</DialogTitle>
					<DialogDescription>
						Please enter your phone number to join the community WhatsApp group
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="phone">Phone Number</Label>
						<Input
							id="phone"
							type="tel"
							placeholder="Enter your 10-digit phone number"
							value={phoneNumber}
							onChange={(e) => setPhoneNumber(e.target.value)}
							maxLength={10}
							disabled={isLoading}
						/>
						{error && <p className="text-sm text-destructive">{error}</p>}
					</div>

					<DialogFooter>
						<Button type="button" variant="outline" onClick={onClose}>
							Cancel
						</Button>
						<Button type="submit" disabled={isLoading || !phoneNumber.trim()}>
							{isLoading ? "Joining..." : "Join Group"}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
