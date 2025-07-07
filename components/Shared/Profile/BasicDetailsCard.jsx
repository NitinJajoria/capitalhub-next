"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Edit, Save, X, Upload, Loader2, AlertCircle } from "lucide-react";
import { toast } from "react-hot-toast";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { useUpdateUserByIdMutation } from "@/redux/api/userApi.js";
import { useCurrentUserData } from "@/hooks/useCurrentUserData";

export default function BasicDetailsCard({ userData }) {
	const { highlightColor } = useCurrentSection();
	const { userId } = useCurrentUserData();
	const [updateUser, { isLoading }] = useUpdateUserByIdMutation();

	const [isEditing, setIsEditing] = useState(false);
	const [formData, setFormData] = useState({
		firstName: userData?.firstName || "",
		lastName: userData?.lastName || "",
		userName: userData?.userName || "",
		designation: userData?.designation || "",
		profilePicture: userData?.profilePicture || "",
	});
	const [errors, setErrors] = useState({});

	const handleSave = async () => {
		// Validation
		const newErrors = {};
		if (!formData.firstName.trim())
			newErrors.firstName = "First name is required";
		if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
		if (!formData.userName.trim()) newErrors.userName = "Username is required";

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			toast.error("Please fix the errors before saving");
			return;
		}

		try {
			await updateUser({
				userId,
				data: {
					firstName: formData.firstName,
					lastName: formData.lastName,
					userName: formData.userName,
					designation: formData.designation,
					profilePicture: formData.profilePicture,
				},
			}).unwrap();

			setIsEditing(false);
			setErrors({});
			toast.success("Profile updated successfully");
		} catch (error) {
			console.error("Error updating profile:", error);
			toast.error(error?.data?.message || "Failed to update profile");
		}
	};

	const handleCancel = () => {
		setFormData({
			firstName: userData?.firstName || "",
			lastName: userData?.lastName || "",
			userName: userData?.userName || "",
			designation: userData?.designation || "",
			profilePicture: userData?.profilePicture || "",
		});
		setErrors({});
		setIsEditing(false);
	};

	const handleImageUpload = (e) => {
		const file = e.target.files[0];
		if (file) {
			// Validate file size (max 5MB)
			if (file.size > 5 * 1024 * 1024) {
				toast.error("Image size should be less than 5MB");
				return;
			}

			// Validate file type
			if (!file.type.startsWith("image/")) {
				toast.error("Please select a valid image file");
				return;
			}

			const reader = new FileReader();
			reader.onloadend = () => {
				setFormData((prev) => ({ ...prev, profilePicture: reader.result }));
			};
			reader.readAsDataURL(file);
		}
	};

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));

		// Clear error when user starts typing
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: "" }));
		}
	};

	const fullName = `${userData?.firstName || ""} ${
		userData?.lastName || ""
	}`.trim();
	const connections = userData?.connectionsCount || 0;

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
								disabled={isLoading}
								className={`bg-${highlightColor}-600 hover:bg-${highlightColor}-700 cursor-pointer`}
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
				<div className="flex items-start gap-4">
					<div className="relative">
						<Avatar className="w-20 h-20">
							<AvatarImage
								src={formData.profilePicture || "/placeholder.svg"}
							/>
							<AvatarFallback className="bg-slate-700 text-white text-lg">
								{formData.firstName?.charAt(0) || ""}
								{formData.lastName?.charAt(0) || ""}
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
									disabled={isLoading}
								/>
							</label>
						)}
					</div>

					<div className="flex-1 space-y-3">
						{isEditing ? (
							<>
								<div className="grid grid-cols-2 gap-3">
									<div>
										<Input
											value={formData.firstName}
											onChange={(e) =>
												handleInputChange("firstName", e.target.value)
											}
											className="bg-[var(--background-secondary)] border-white/20"
											placeholder="First Name *"
											disabled={isLoading}
										/>
										{errors.firstName && (
											<p className="text-red-400 text-xs mt-1">
												{errors.firstName}
											</p>
										)}
									</div>
									<div>
										<Input
											value={formData.lastName}
											onChange={(e) =>
												handleInputChange("lastName", e.target.value)
											}
											className="bg-[var(--background-secondary)] border-white/20"
											placeholder="Last Name *"
											disabled={isLoading}
										/>
										{errors.lastName && (
											<p className="text-red-400 text-xs mt-1">
												{errors.lastName}
											</p>
										)}
									</div>
								</div>
								<div>
									<Input
										value={formData.userName}
										onChange={(e) =>
											handleInputChange("userName", e.target.value)
										}
										className="bg-[var(--background-secondary)] border-white/20"
										placeholder="Username *"
										disabled={isLoading}
									/>
									{errors.userName && (
										<p className="text-red-400 text-xs mt-1">
											{errors.userName}
										</p>
									)}
								</div>
								<Input
									value={formData.designation}
									onChange={(e) =>
										handleInputChange("designation", e.target.value)
									}
									className="bg-[var(--background-secondary)] border-white/20"
									placeholder="Designation"
									disabled={isLoading}
								/>
							</>
						) : (
							<>
								<div>
									<h3 className="text-xl font-semibold text-white">
										{fullName || "Name not provided"}
									</h3>
									<p className="text-muted-foreground">
										@{userData?.userName || "username"}
									</p>
								</div>
								<p className="text-muted-foreground">
									{userData?.designation || "No designation provided"}
								</p>
								<Badge
									variant="secondary"
									className={`bg-${highlightColor}-600/20 text-${highlightColor}-400`}
								>
									{connections} Connection{connections !== 1 ? "s" : ""}
								</Badge>
							</>
						)}
					</div>
				</div>

				{/* Show validation errors */}
				{Object.keys(errors).length > 0 && (
					<Alert variant="destructive" className="mt-4">
						<AlertCircle className="h-4 w-4" />
						<AlertDescription>
							Please fix the errors above before saving your changes.
						</AlertDescription>
					</Alert>
				)}
			</CardContent>
		</Card>
	);
}
