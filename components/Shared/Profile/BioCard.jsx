"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Edit, Save, X, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { useUpdateUserByIdMutation } from "@/redux/api/userApi.js";
import { useCurrentUserData } from "@/hooks/useCurrentUserData";

export default function BioCard({ userData }) {
	const { userId } = useCurrentUserData();
	const [updateUser, { isLoading }] = useUpdateUserByIdMutation();

	const [isEditing, setIsEditing] = useState(false);
	const [bio, setBio] = useState(userData?.bio || "");

	const handleSave = async () => {
		try {
			await updateUser({
				userId,
				data: { bio },
			}).unwrap();

			setIsEditing(false);
			toast.success("Bio updated successfully");
		} catch (error) {
			console.error("Error updating bio:", error);
			toast.error(error?.data?.message || "Failed to update bio");
		}
	};

	const handleCancel = () => {
		setBio(userData?.bio || "");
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
								disabled={isLoading}
								className="bg-orange-600 hover:bg-orange-700 cursor-pointer"
							>
								{isLoading ? (
									<Loader2 className="w-4 h-4 animate-spin" />
								) : (
									<Save className="w-4 h-4" />
								)}
							</Button>
							<Button
								size="sm"
								variant="outline"
								onClick={handleCancel}
								disabled={isLoading}
								className="cursor-pointer bg-transparent"
							>
								<X className="w-4 h-4" />
							</Button>
						</>
					) : (
						<Button
							size="sm"
							variant="outline"
							onClick={() => setIsEditing(true)}
							className="cursor-pointer"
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
						disabled={isLoading}
					/>
				) : (
					<p className="leading-relaxed text-muted-foreground">
						{userData?.bio || "No bio available. Click edit to add your bio."}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
