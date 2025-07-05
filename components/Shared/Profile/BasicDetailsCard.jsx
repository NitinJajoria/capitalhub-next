"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Edit, Save, X, Upload } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function BasicDetailsCard({ userData, setUser }) {
	const { highlightColor } = useCurrentSection();
	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState({
		name: userData.firstName + " " + userData.lastName,
		username: userData.userName,
		designation: userData.designation,
		avatar: userData.profilePicture,
	});

	const handleSave = () => {
		setUser((prev) => ({ ...prev, ...formData }));
		setIsEditing(false);
	};

	const handleCancel = () => {
		setFormData({
			name: userData.firstName + " " + userData.lastName,
			username: userData.userName,
			designation: userData.designation,
			avatar: userData.profilePicture,
		});
		setIsEditing(false);
	};

	const handleImageUpload = (e) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setFormData((prev) => ({ ...prev, avatar: reader.result }));
			};
			reader.readAsDataURL(file);
		}
	};

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader className="flex flex-row items-center justify-between">
				<h2 className="text-xl font-semibold">Basic Details</h2>
				<div className="flex gap-2">
					{isEditing ? (
						<>
							<Button
								size="sm"
								onClick={handleSave}
								className={`bg-${highlightColor}-600 hover:bg-${highlightColor}-700`}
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
				<div className="flex items-start gap-4">
					<div className="relative">
						<Avatar className="w-20 h-20">
							<AvatarImage src={formData.avatar || "/placeholder.svg"} />
							<AvatarFallback className="bg-slate-700 text-white text-lg">
								{formData.name
									.split(" ")
									.map((n) => n[0])
									.join("")}
							</AvatarFallback>
						</Avatar>
						{isEditing && (
							<label
								className={`absolute -bottom-2 -right-2 bg-${highlightColor}-600 rounded-full p-1 cursor-pointer hover:bg-${highlightColor}-700 transition-colors`}
							>
								<Upload className="w-3 h-3 text-white" />
								<input
									type="file"
									accept="image/*"
									onChange={handleImageUpload}
									className="hidden"
								/>
							</label>
						)}
					</div>

					<div className="flex-1 space-y-3">
						{isEditing ? (
							<>
								<Input
									value={formData.name}
									onChange={(e) =>
										setFormData((prev) => ({ ...prev, name: e.target.value }))
									}
									className="bg-[var(--background-secondary)] border-white/20"
									placeholder="Full Name"
								/>
								<Input
									value={formData.username}
									onChange={(e) =>
										setFormData((prev) => ({
											...prev,
											username: e.target.value,
										}))
									}
									className="bg-[var(--background-secondary)] border-white/20"
									placeholder="Username"
								/>
								<Input
									value={formData.designation}
									onChange={(e) =>
										setFormData((prev) => ({
											...prev,
											designation: e.target.value,
										}))
									}
									className="bg-[var(--background-secondary)] border-white/20"
									placeholder="Designation"
								/>
							</>
						) : (
							<>
								<div>
									<h3 className="text-xl font-semibold text-white">
										{user.name}
									</h3>
									<p className="">@{user.username}</p>
								</div>
								<p className="">{user.designation}</p>
								<Badge
									variant="secondary"
									className={`bg-${highlightColor}-600/20 text-${highlightColor}-400`}
								>
									{user.connections} Connections
								</Badge>
							</>
						)}
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
