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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

export default function OneLinkShareDialog({
	open,
	onClose,
	oneLinkUrl,
	introMessage,
}) {
	const [secretKey, setSecretKey] = useState("2574"); // Mock secret key
	const [isAssigned, setIsAssigned] = useState(false);

	const handleAssignKey = () => {
		// In a real app, this would be an API call
		setIsAssigned(true);

		toast.success(
			"Secret key assigned - Your secret key has been set successfully"
		);

		setTimeout(() => {
			setIsAssigned(false);
		}, 2000);
	};

	const handleCopyToClipboard = (text) => {
		navigator.clipboard.writeText(text);

		toast.success("Copied to clipboard - content has been copied to clipboard");
	};

	// Format message for sharing
	const getShareableContent = () => {
		const formattedMessage = introMessage.replace(/<br\s*\/?>/g, "\n");
		return `${formattedMessage}\n\nHere is Our OneLink: https://${oneLinkUrl}\nSecret Key: ${secretKey}`;
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-xl border-white/20 bg-[var(--background-primary)]">
				<DialogHeader>
					<DialogTitle>
						Publish Your OneLink to share with your prospects
					</DialogTitle>
				</DialogHeader>

				<div className="space-y-6 py-4">
					{isAssigned && (
						<div className="bg-green-500/10 text-green-500 p-2 rounded-md text-center text-sm">
							Secret key assigned successfully!
						</div>
					)}

					<div className="space-y-2">
						<Label htmlFor="secretKey">Assign Secret Key</Label>
						<div className="flex space-x-2">
							<Input
								id="secretKey"
								value={secretKey}
								onChange={(e) => setSecretKey(e.target.value)}
								placeholder="4 digit Key"
								maxLength={4}
								pattern="[0-9]{4}"
								inputMode="numeric"
								className="flex-1 border-white/20 bg-[var(--background-tertiary)]"
							/>
							<Button
								onClick={handleAssignKey}
								className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
							>
								Assign
							</Button>
						</div>
						<p className="text-xs text-muted-foreground">
							Enter a 4-digit numeric key for secure access
						</p>
					</div>

					<div className="space-y-2">
						<Label>OneLink URL</Label>
						<div className="flex items-center space-x-2">
							<a
								href={`https://${oneLinkUrl}`}
								target="_blank"
								rel="noopener noreferrer"
								className="text-orange-500 hover:underline flex items-center"
							>
								OneLink <ExternalLink className="ml-1 h-3 w-3" />
							</a>
						</div>
					</div>

					<div className="space-y-2">
						<Label>Share via</Label>
						<div className="flex space-x-2">
							<Button
								variant="outline"
								className="flex-1 space-x-2 border-white/20 bg-[var(--background-tertiary)] cursor-pointer"
								onClick={() => {
									window.open(
										`https://wa.me/?text=${encodeURIComponent(
											getShareableContent()
										)}`,
										"_blank"
									);
								}}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="#25D366"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="lucide lucide-message-circle hidden sm:block"
								>
									<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
								</svg>
								<span>WhatsApp</span>
							</Button>
							<Button
								variant="outline"
								className="flex-1 space-x-2 border-white/20 bg-[var(--background-tertiary)] cursor-pointer"
								onClick={() => {
									window.open(
										`mailto:?subject=Check out my OneLink&body=${encodeURIComponent(
											getShareableContent()
										)}`,
										"_blank"
									);
								}}
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
									className="lucide lucide-mail  hidden sm:block"
								>
									<rect width="20" height="16" x="2" y="4" rx="2" />
									<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
								</svg>
								<span>Email</span>
							</Button>
							<Button
								variant="outline"
								onClick={() => handleCopyToClipboard(getShareableContent())}
								className="flex-1 space-x-2 border-white/20 bg-[var(--background-tertiary)] cursor-pointer"
							>
								<Copy className="h-4 w-4  hidden sm:block" />
								<span>Copy</span>
							</Button>
						</div>
					</div>
				</div>

				<DialogFooter className="sm:justify-start">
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
