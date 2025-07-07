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
import { Copy, ExternalLink, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

// RTK Query imports
import {
	useCreateSecretKeyMutation,
	useUpdateSecretKeyMutation,
} from "@/redux/api/startupApi.js";

export default function OneLinkShareDialog({
	open,
	onClose,
	oneLinkUrl,
	introMessage,
	companyData,
}) {
	const [secretKey, setSecretKey] = useState(
		companyData?.secretOneLinkKey || ""
	);
	const [newSecretKey, setNewSecretKey] = useState("");
	const [isAssigned, setIsAssigned] = useState(false);

	// RTK Query hooks
	const [createSecretKey, { isLoading: isCreating }] =
		useCreateSecretKeyMutation();
	const [updateSecretKey, { isLoading: isUpdating }] =
		useUpdateSecretKeyMutation();

	const handleCreateKey = async () => {
		if (!newSecretKey || newSecretKey.length !== 4) {
			toast.error("Please enter a 4-digit secret key");
			return;
		}

		try {
			await createSecretKey({
				secretOneLinkKey: newSecretKey,
			}).unwrap();

			setSecretKey(newSecretKey);
			setNewSecretKey("");
			setIsAssigned(true);

			toast.success("Secret key created successfully!");

			setTimeout(() => {
				setIsAssigned(false);
			}, 2000);
		} catch (error) {
			console.error("Error creating secret key:", error);
			toast.error(
				error?.data?.message || "Failed to create secret key. Please try again."
			);
		}
	};

	const handleUpdateKey = async () => {
		if (!newSecretKey || newSecretKey.length !== 4) {
			toast.error("Please enter a 4-digit secret key");
			return;
		}

		if (!secretKey) {
			toast.error("No existing secret key found");
			return;
		}

		try {
			await updateSecretKey({
				oldSecretKey: secretKey,
				newSecretKey: newSecretKey,
			}).unwrap();

			setSecretKey(newSecretKey);
			setNewSecretKey("");
			setIsAssigned(true);

			toast.success("Secret key updated successfully!");

			setTimeout(() => {
				setIsAssigned(false);
			}, 2000);
		} catch (error) {
			console.error("Error updating secret key:", error);
			toast.error(
				error?.data?.message || "Failed to update secret key. Please try again."
			);
		}
	};

	const handleAssignKey = () => {
		if (secretKey) {
			handleUpdateKey();
		} else {
			handleCreateKey();
		}
	};

	const handleCopyToClipboard = (text) => {
		navigator.clipboard.writeText(text);
		toast.success("Copied to clipboard - content has been copied to clipboard");
	};

	// Format message for sharing
	const getShareableContent = () => {
		if (!introMessage) return `Check out our OneLink: https://${oneLinkUrl}`;

		const formattedMessage = introMessage.replace(/<br\s*\/?>/g, "\n");
		return `${formattedMessage}\n\nHere is Our OneLink: https://${oneLinkUrl}${
			secretKey ? `\nSecret Key: ${secretKey}` : ""
		}`;
	};

	const isLoading = isCreating || isUpdating;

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
							Secret key {secretKey ? "updated" : "created"} successfully!
						</div>
					)}

					<div className="space-y-2">
						<Label htmlFor="secretKey">
							{secretKey ? "Update Secret Key" : "Create Secret Key"}
						</Label>
						<div className="flex space-x-2">
							<Input
								id="secretKey"
								value={newSecretKey}
								onChange={(e) => {
									const value = e.target.value.replace(/\D/g, "").slice(0, 4);
									setNewSecretKey(value);
								}}
								placeholder={secretKey || "4 digit Key"}
								maxLength={4}
								pattern="[0-9]{4}"
								inputMode="numeric"
								className="flex-1 border-white/20 bg-[var(--background-tertiary)]"
								disabled={isLoading}
							/>
							<Button
								onClick={handleAssignKey}
								disabled={
									isLoading || !newSecretKey || newSecretKey.length !== 4
								}
								className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
							>
								{isLoading ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										{secretKey ? "Updating..." : "Creating..."}
									</>
								) : secretKey ? (
									"Update"
								) : (
									"Create"
								)}
							</Button>
						</div>
						<p className="text-xs text-muted-foreground">
							Enter a 4-digit numeric key for secure access
							{secretKey && (
								<span className="block mt-1 text-green-600">
									Current key: {secretKey}
								</span>
							)}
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
									className="lucide lucide-mail hidden sm:block"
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
								<Copy className="h-4 w-4 hidden sm:block" />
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
