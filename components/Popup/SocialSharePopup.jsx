import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Twitter, Facebook, Linkedin, X } from "lucide-react";
import { FaWhatsapp as WhatsApp } from "react-icons/fa";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogOverlay,
	DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast, { Toaster } from "react-hot-toast";

const SocialSharePopup = ({ url = "", isOpen, setIsOpen }) => {
	const [whatsappMessage, setWhatsappMessage] = useState("");

	const handleCopyLink = async () => {
		try {
			await navigator.clipboard.writeText(url);
			toast.success("Link copied to clipboard!");
		} catch (err) {
			console.error("Failed to copy link:", err);
			toast.error("Failed to copy link. Please try again.");
		}
	};

	const shareToSocial = (platform) => {
		const shareText = encodeURIComponent(whatsappMessage);
		const encodedUrl = encodeURIComponent(url);

		const shareUrls = {
			twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${shareText}`,
			facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
			linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
			whatsapp: `https://wa.me/?text=${shareText}%20${encodedUrl}`,
		};

		window.open(shareUrls[platform], "_blank", "width=600,height=400");
	};

	const socialButtons = [
		{
			name: "twitter",
			icon: <Twitter size={20} />,
			color: "bg-blue-400 hover:bg-blue-500",
			label: "Share on Twitter",
		},
		{
			name: "facebook",
			icon: <Facebook size={20} />,
			color: "bg-blue-600 hover:bg-blue-700",
			label: "Share on Facebook",
		},
		{
			name: "linkedin",
			icon: <Linkedin size={20} />,
			color: "bg-blue-700 hover:bg-blue-800",
			label: "Share on LinkedIn",
		},
		{
			name: "whatsapp",
			icon: <WhatsApp size={20} />,
			color: "bg-green-500 hover:bg-green-600",
			label: "Share on WhatsApp",
		},
	];

	return (
		<AnimatePresence>
			{isOpen && (
				<Dialog open={isOpen} onOpenChange={setIsOpen}>
					<DialogOverlay
						className="bg-black/50 backdrop-blur-sm"
						as={motion.div}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					/>
					<DialogContent
						className="sm:max-w-fit p-0 overflow-hidden bg-[var(--background-primary)] border-none"
						as={motion.div}
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.9, opacity: 0 }}
						transition={{ type: "spring", bounce: 0.3 }}
					>
						<DialogHeader className="p-6 pb-2">
							<div className="flex items-center justify-between">
								<DialogTitle className="text-xl font-bold">
									Share on Socials
								</DialogTitle>
							</div>
							<DialogDescription>
								Share this link via your favorite social media platform or copy
								it directly.
							</DialogDescription>
						</DialogHeader>

						<div className="p-6 pt-2">
							<div className="flex justify-center space-x-3 mb-6">
								{socialButtons.map((button) => (
									<motion.button
										key={button.name}
										whileHover={{ y: -2 }}
										// whileTap={{ scale: 0.95 }}
										className={`rounded-full p-3 text-white ${button.color} transition-colors duration-200 ease-in-out cursor-pointer`}
										onClick={() => shareToSocial(button.name)}
										aria-label={button.label}
									>
										{button.icon}
									</motion.button>
								))}
							</div>

							<div className="space-y-4">
								<div className="space-y-2">
									<Label htmlFor="whatsapp-message">WhatsApp Message:</Label>
									<Input
										id="whatsapp-message"
										value={whatsappMessage}
										onChange={(e) => setWhatsappMessage(e.target.value)}
										placeholder="Enter message for WhatsApp"
										className="focus-visible:ring-offset-0 border-white/20"
									/>
								</div>

								<div className="relative">
									<div className="flex items-center space-x-2">
										<div className="relative flex-1 rounded-md border border-white/20 overflow-hidden">
											<div className="px-3 py-2 pr-10 text-sm truncate">
												{url}
											</div>
										</div>
										<Button
											variant="outline"
											onClick={handleCopyLink}
											className="transition-all hover:bg-primary hover:text-primary-foreground border-white/20 cursor-pointer"
											as={motion.button}
											// whileTap={{ scale: 0.95 }}
										>
											<Copy size={16} className="mr-2" />
											Copy
										</Button>
									</div>
								</div>
							</div>
						</div>
					</DialogContent>
				</Dialog>
			)}
		</AnimatePresence>
	);
};

export default SocialSharePopup;
