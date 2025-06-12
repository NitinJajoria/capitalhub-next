"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Twitter, Facebook, Linkedin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import toast from "react-hot-toast";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ShareCommunityDialog({
	isOpen,
	onClose,
	communityId,
	communityName,
}) {
	const [message, setMessage] = useState(
		`Check out this amazing community: ${communityName}`
	);

	const communityUrl =
		typeof window !== "undefined"
			? `${window.location.origin}/startup/community/${communityId}`
			: `/startup/community/${communityId}`;

	const handleCopyLink = async () => {
		try {
			await navigator.clipboard.writeText(communityUrl);
			toast.success(
				"Link copied - Community link has been copied to clipboard."
			);
		} catch (err) {
			toast.error("Failed to copy link. Please try again.");
		}
	};

	const shareToSocial = (platform) => {
		const shareText = encodeURIComponent(message);
		const encodedUrl = encodeURIComponent(communityUrl);

		const shareUrls = {
			twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`,
			facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
			linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
			whatsapp: `https://wa.me/?text=${shareText}%20${encodedUrl}`,
		};

		if (typeof window !== "undefined") {
			window.open(shareUrls[platform], "_blank", "width=600,height=400");
		}
	};

	const socialButtons = [
		{
			name: "twitter",
			icon: <Twitter size={18} />,
			label: "Share on Twitter",
			className: "bg-[#1DA1F2] hover:bg-[#1a94df]",
		},
		{
			name: "facebook",
			icon: <Facebook size={18} />,
			label: "Share on Facebook",
			className: "bg-[#4267B2] hover:bg-[#3b5998]",
		},
		{
			name: "linkedin",
			icon: <Linkedin size={18} />,
			label: "Share on LinkedIn",
			className: "bg-[#0077B5] hover:bg-[#006699]",
		},
		{
			name: "whatsapp",
			icon: <FaWhatsapp size={18} />,
			label: "Share on WhatsApp",
			className: "bg-[#25D366] hover:bg-[#20bd5c]",
		},
	];

	return (
		<AnimatePresence>
			{isOpen && (
				<Dialog open={isOpen} onOpenChange={onClose}>
					<DialogContent className="sm:max-w-md bg-[var(--background-primary)] border-white/20 shadow-sm">
						<DialogHeader>
							<DialogTitle>Share Community</DialogTitle>
						</DialogHeader>

						<div className="flex justify-center space-x-2 my-4">
							{socialButtons.map((button) => (
								<motion.button
									key={button.name}
									whileHover={{ y: -2 }}
									whileTap={{ scale: 0.95 }}
									className={`rounded-full p-2 text-white ${button.className}`}
									onClick={() => shareToSocial(button.name)}
									aria-label={button.label}
								>
									{button.icon}
								</motion.button>
							))}
						</div>

						<div className="space-y-4 mt-2">
							<div className="space-y-2">
								<Label htmlFor="message">Custom Message</Label>
								<Input
									id="message"
									value={message}
									onChange={(e) => setMessage(e.target.value)}
									placeholder="Enter a custom message"
									className="border-white/20 bg-[var(--background-tertiary)]"
								/>
							</div>

							<div className="flex items-center space-x-2">
								<div className="grid flex-1 gap-2">
									<Label htmlFor="link" className="sr-only">
										Link
									</Label>
									<Input
										id="link"
										readOnly
										value={communityUrl}
										className="w-full border-white/20 bg-[var(--background-tertiary)]"
									/>
								</div>
								<Button
									type="button"
									onClick={handleCopyLink}
									className="bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
								>
									<Copy className="h-4 w-4 mr-1" />
									Copy
								</Button>
							</div>
						</div>
					</DialogContent>
				</Dialog>
			)}
		</AnimatePresence>
	);
}
