"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe, Linkedin, Twitter, Facebook } from "lucide-react";

export default function SocialLinksForm({ socialLinks, onChange }) {
	const handleChange = (e) => {
		const { name, value } = e.target;
		onChange({
			...socialLinks,
			[name]: value,
		});
	};

	return (
		<div className="space-y-4">
			<div className="flex items-center space-x-2">
				<Globe className="h-5 w-5 text-muted-foreground" />
				<div className="flex-1 space-y-1">
					<Label htmlFor="website">Website</Label>
					<Input
						id="website"
						name="website"
						value={socialLinks.website || ""}
						onChange={handleChange}
						placeholder="https://example.com"
						className="border-white/20 bg-[var(--background-tertiary)]"
					/>
				</div>
			</div>

			<div className="flex items-center space-x-2">
				<Linkedin className="h-5 w-5 text-muted-foreground" />
				<div className="flex-1 space-y-1">
					<Label htmlFor="linkedin">LinkedIn</Label>
					<Input
						id="linkedin"
						name="linkedin"
						value={socialLinks.linkedin || ""}
						onChange={handleChange}
						placeholder="https://linkedin.com/company/example"
						className="border-white/20 bg-[var(--background-tertiary)]"
					/>
				</div>
			</div>

			<div className="flex items-center space-x-2">
				<Twitter className="h-5 w-5 text-muted-foreground" />
				<div className="flex-1 space-y-1">
					<Label htmlFor="twitter">Twitter</Label>
					<Input
						id="twitter"
						name="twitter"
						value={socialLinks.twitter || ""}
						onChange={handleChange}
						placeholder="https://twitter.com/example"
						className="border-white/20 bg-[var(--background-tertiary)]"
					/>
				</div>
			</div>

			<div className="flex items-center space-x-2">
				<Facebook className="h-5 w-5 text-muted-foreground" />
				<div className="flex-1 space-y-1">
					<Label htmlFor="facebook">Facebook</Label>
					<Input
						id="facebook"
						name="facebook"
						value={socialLinks.facebook || ""}
						onChange={handleChange}
						placeholder="https://facebook.com/example"
						className="border-white/20 bg-[var(--background-tertiary)]"
					/>
				</div>
			</div>
		</div>
	);
}
