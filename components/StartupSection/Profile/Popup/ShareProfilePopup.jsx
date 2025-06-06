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
import { Copy, Twitter, Facebook, Linkedin, Mail } from "lucide-react";

export default function ShareProfilePopup({
	open,
	onClose,
	profileUrl,
	userData,
}) {
	const [copied, setCopied] = useState(false);

	const handleCopy = () => {
		navigator.clipboard.writeText(profileUrl);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	const shareText = `Check out ${userData?.firstName} ${userData?.lastName}'s profile!`;

	const shareViaTwitter = () => {
		window.open(
			`https://twitter.com/intent/tweet?url=${encodeURIComponent(
				profileUrl
			)}&text=${encodeURIComponent(shareText)}`,
			"_blank"
		);
	};

	const shareViaFacebook = () => {
		window.open(
			`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
				profileUrl
			)}`,
			"_blank"
		);
	};

	const shareViaLinkedin = () => {
		window.open(
			`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
				profileUrl
			)}`,
			"_blank"
		);
	};

	const shareViaEmail = () => {
		window.open(
			`mailto:?subject=${encodeURIComponent(
				shareText
			)}&body=${encodeURIComponent(profileUrl)}`,
			"_blank"
		);
	};

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Share Profile</DialogTitle>
				</DialogHeader>

				<div className="flex items-center space-x-2 mt-4">
					<div className="grid flex-1 gap-2">
						<Input value={profileUrl} readOnly className="pr-12" />
					</div>
					<Button type="submit" size="sm" className="px-3" onClick={handleCopy}>
						<span className="sr-only">Copy</span>
						{copied ? "Copied!" : <Copy className="h-4 w-4" />}
					</Button>
				</div>

				<div className="flex justify-center gap-4 mt-4">
					<Button
						variant="outline"
						size="icon"
						className="rounded-full h-10 w-10 bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2]/20 hover:text-[#1DA1F2]"
						onClick={shareViaTwitter}
					>
						<Twitter className="h-5 w-5" />
					</Button>

					<Button
						variant="outline"
						size="icon"
						className="rounded-full h-10 w-10 bg-[#4267B2]/10 text-[#4267B2] hover:bg-[#4267B2]/20 hover:text-[#4267B2]"
						onClick={shareViaFacebook}
					>
						<Facebook className="h-5 w-5" />
					</Button>

					<Button
						variant="outline"
						size="icon"
						className="rounded-full h-10 w-10 bg-[#0077B5]/10 text-[#0077B5] hover:bg-[#0077B5]/20 hover:text-[#0077B5]"
						onClick={shareViaLinkedin}
					>
						<Linkedin className="h-5 w-5" />
					</Button>

					<Button
						variant="outline"
						size="icon"
						className="rounded-full h-10 w-10 bg-muted hover:bg-muted/80"
						onClick={shareViaEmail}
					>
						<Mail className="h-5 w-5" />
					</Button>
				</div>

				<DialogFooter className="sm:justify-start">
					<Button variant="secondary" onClick={onClose}>
						Close
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
