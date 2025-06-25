"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Save, X } from "lucide-react";

export default function BioCard({ user, setUser }) {
	const [isEditing, setIsEditing] = useState(false);
	const [bio, setBio] = useState(user.bio);

	const handleSave = () => {
		setUser((prev) => ({ ...prev, bio }));
		setIsEditing(false);
	};

	const handleCancel = () => {
		setBio(user.bio);
		setIsEditing(false);
	};

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader className="flex flex-row items-center justify-between">
				<h2 className="text-xl font-semibold text-white">About Me</h2>
				<div className="flex gap-2">
					{isEditing ? (
						<>
							<Button
								size="sm"
								onClick={handleSave}
								className="bg-orange-600 hover:bg-orange-700"
							>
								<Save className="w-4 h-4" />
							</Button>
							<Button size="sm" variant="outline" onClick={handleCancel}>
								<X className="w-4 h-4" />
							</Button>
						</>
					) : (
						<Button
							size="sm"
							variant="outline"
							onClick={() => setIsEditing(true)}
						>
							<Edit className="w-4 h-4" />
						</Button>
					)}
				</div>
			</CardHeader>
			<CardContent>
				{isEditing ? (
					<Textarea
						value={bio}
						onChange={(e) => setBio(e.target.value)}
						className="bg-[var(--background-secondary)] border-white/20 min-h-[100px]"
						placeholder="Tell us about yourself..."
					/>
				) : (
					<p className="leading-relaxed">
						{user.bio || "No bio available"}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
