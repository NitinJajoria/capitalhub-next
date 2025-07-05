"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import { Trash2, User, Loader2, Eye, EyeOff } from "lucide-react";
import GoldenTick from "@/public/Images/HomeFeed/GoldenTick.svg";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";
import { useRequestPasswordResetMutation } from "@/redux/api/userApi.js";
import LogoutPopup from "@/components/Popup/LogoutPopup.jsx";

export default function ManageAccounts() {
	const { currentSection, highlightColor } = useCurrentSection();
	const { fullName, profilePic, email, isSubscribed } = useCurrentUserData();

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);

	const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);

	// Password change state
	const [passwordData, setPasswordData] = useState({
		oldPassword: "",
		newPassword: "",
		confirmPassword: "",
	});

	// Password visibility state
	const [showPasswords, setShowPasswords] = useState({
		old: false,
		new: false,
		confirm: false,
	});

	// Form validation state
	const [validationErrors, setValidationErrors] = useState({});

	// RTK Query mutation hook
	const [requestPasswordReset, { isLoading: isResettingPassword }] =
		useRequestPasswordResetMutation();

	const handlePasswordChange = (e) => {
		const { name, value } = e.target;
		setPasswordData((prev) => ({ ...prev, [name]: value }));

		// Clear validation errors when user starts typing
		if (validationErrors[name]) {
			setValidationErrors((prev) => ({ ...prev, [name]: "" }));
		}
	};

	const togglePasswordVisibility = (field) => {
		setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
	};

	const validatePasswords = () => {
		const errors = {};

		// Check if new password is provided
		if (!passwordData.newPassword.trim()) {
			errors.newPassword = "New password is required";
		} else if (passwordData.newPassword.length < 6) {
			errors.newPassword = "Password must be at least 6 characters long";
		}

		// Check if confirm password is provided
		if (!passwordData.confirmPassword.trim()) {
			errors.confirmPassword = "Please confirm your new password";
		}

		// Check if passwords match
		if (passwordData.newPassword && passwordData.confirmPassword) {
			if (passwordData.newPassword !== passwordData.confirmPassword) {
				errors.confirmPassword = "New passwords don't match";
			}
		}

		// Check if old password is provided (if your API requires it)
		if (!passwordData.oldPassword.trim()) {
			errors.oldPassword = "Current password is required";
		}

		setValidationErrors(errors);
		return Object.keys(errors).length === 0;
	};

	const handleSavePassword = async (e) => {
		e.preventDefault();

		// Validate passwords first
		if (!validatePasswords()) {
			toast.error("Please fix the errors below and try again.");
			return;
		}

		try {
			// Use email or username for password reset
			const usernameOrEmail =
				currentUser?.email || currentUser?.userName || email;

			if (!usernameOrEmail) {
				toast.error(
					"Unable to identify user account. Please try logging in again."
				);
				return;
			}

			const result = await requestPasswordReset({
				usernameOrEmail: usernameOrEmail,
				password: passwordData.newPassword,
			}).unwrap();

			toast.success("Password reset successful!");

			// Reset form on success
			setPasswordData({
				oldPassword: "",
				newPassword: "",
				confirmPassword: "",
			});
			setValidationErrors({});
			setShowPasswords({ old: false, new: false, confirm: false });
		} catch (error) {
			console.error("Password reset failed:", error);

			toast.error("Something went wrong. Please try again.");
		}
	};

	const handleLogout = () => {
		setIsLogoutPopupOpen(true);
	};

	// Close logout popup
	const handleCloseLogoutPopup = () => {
		setIsLogoutPopupOpen(false);
	};

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.1 },
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 100 },
		},
	};

	return (
		<div className="p-4 md:p-8">
			<motion.div
				className="grid grid-cols-1 md:grid-cols-3 gap-6"
				variants={containerVariants}
				initial="hidden"
				animate="visible"
			>
				{/* Password Change Card */}
				<motion.div variants={itemVariants}>
					<Card className="border-[#2a2a2a] shadow-lg">
						<CardHeader className="flex flex-row items-center gap-3">
							<div
								className={`w-10 h-10 rounded-full bg-${highlightColor}-500 flex items-center justify-center`}
							>
								<User className="h-5 w-5" />
							</div>
							<CardTitle>Reset Password</CardTitle>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSavePassword} className="space-y-4">
								<div className="space-y-2">
									<label htmlFor="oldPassword" className="text-sm">
										Current Password
									</label>
									<div className="relative">
										<Input
											id="oldPassword"
											name="oldPassword"
											type={showPasswords.old ? "text" : "password"}
											value={passwordData.oldPassword}
											onChange={handlePasswordChange}
											className="bg-[#1e1e1e] border-[#333333] pr-10"
											required
										/>
										<button
											type="button"
											className="absolute inset-y-0 right-0 pr-3 flex items-center"
											onClick={() => togglePasswordVisibility("old")}
										>
											{showPasswords.old ? (
												<EyeOff className="h-4 w-4 text-gray-400" />
											) : (
												<Eye className="h-4 w-4 text-gray-400" />
											)}
										</button>
									</div>
									{validationErrors.oldPassword && (
										<p className="text-sm text-red-500">
											{validationErrors.oldPassword}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<label htmlFor="newPassword" className="text-sm">
										New Password
									</label>
									<div className="relative">
										<Input
											id="newPassword"
											name="newPassword"
											type={showPasswords.new ? "text" : "password"}
											value={passwordData.newPassword}
											onChange={handlePasswordChange}
											className="bg-[#1e1e1e] border-[#333333] pr-10"
											required
										/>
										<button
											type="button"
											className="absolute inset-y-0 right-0 pr-3 flex items-center"
											onClick={() => togglePasswordVisibility("new")}
										>
											{showPasswords.new ? (
												<EyeOff className="h-4 w-4 text-gray-400" />
											) : (
												<Eye className="h-4 w-4 text-gray-400" />
											)}
										</button>
									</div>
									{validationErrors.newPassword && (
										<p className="text-sm text-red-500">
											{validationErrors.newPassword}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<label htmlFor="confirmPassword" className="text-sm">
										Confirm New Password
									</label>
									<div className="relative">
										<Input
											id="confirmPassword"
											name="confirmPassword"
											type={showPasswords.confirm ? "text" : "password"}
											value={passwordData.confirmPassword}
											onChange={handlePasswordChange}
											className="bg-[#1e1e1e] border-[#333333] pr-10"
											required
										/>
										<button
											type="button"
											className="absolute inset-y-0 right-0 pr-3 flex items-center"
											onClick={() => togglePasswordVisibility("confirm")}
										>
											{showPasswords.confirm ? (
												<EyeOff className="h-4 w-4 text-gray-400" />
											) : (
												<Eye className="h-4 w-4 text-gray-400" />
											)}
										</button>
									</div>
									{validationErrors.confirmPassword && (
										<p className="text-sm text-red-500">
											{validationErrors.confirmPassword}
										</p>
									)}
								</div>

								<motion.div
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className="pt-2"
								>
									<Button
										type="submit"
										className={`w-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600`}
										disabled={isResettingPassword}
									>
										{isResettingPassword ? (
											<>
												<Loader2 className="h-4 w-4 mr-2 animate-spin" />
												Updating Password...
											</>
										) : (
											"Save Changes"
										)}
									</Button>
								</motion.div>
							</form>
						</CardContent>
					</Card>
				</motion.div>

				{/* Present Account Card */}
				<motion.div variants={itemVariants}>
					<Card className="border-[#2a2a2a] shadow-lg">
						<CardHeader className="flex flex-row items-center gap-3">
							<div
								className={`w-10 h-10 rounded-full bg-${highlightColor}-500 flex items-center justify-center`}
							>
								<User className="h-5 w-5" />
							</div>
							<CardTitle>Present account</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center gap-4 mb-6">
								<div className="relative">
									<Avatar className="h-12 w-12">
										<AvatarImage
											src={profilePic || "/placeholder.svg"}
											alt={fullName}
										/>
										<AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
									</Avatar>
								</div>
								<div>
									<h3 className="text-lg font-semibold flex gap-2">
										{fullName ? fullName : "User Name"}
										{isSubscribed && (
											<Image
												src={GoldenTick || "/placeholder.svg"}
												alt="GoldenTick"
												width={20}
												height={20}
											/>
										)}
									</h3>
									<p className="text-sm">{email ? email : "User Email"}</p>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<motion.div
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									<Link
										href={
											currentSection === "startup"
												? "/startup/manage-profile"
												: "/investor/manage-profile"
										}
									>
										<Button
											className={`w-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
										>
											View Profile
										</Button>
									</Link>
								</motion.div>

								<motion.div
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
									className="cursor-pointer"
								>
									<Button
										onClick={handleLogout}
										className="w-full bg-red-600 hover:bg-red-700 cursor-pointer"
									>
										Log out
									</Button>
								</motion.div>
							</div>
						</CardContent>
					</Card>
				</motion.div>

				{/* Accounts Card */}
				<motion.div variants={itemVariants}>
					<Card className="border-[#2a2a2a] shadow-lg">
						<CardHeader className="flex flex-row items-center gap-3">
							<div
								className={`w-10 h-10 rounded-full bg-${highlightColor}-500 flex items-center justify-center`}
							>
								<User className="h-5 w-5" />
							</div>
							<CardTitle>Accounts</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center gap-4">
									<div className="relative">
										<Avatar className="h-12 w-12">
											<AvatarImage
												src={profilePic || "/placeholder.svg"}
												alt={fullName}
											/>
											<AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
										</Avatar>
									</div>
									<div>
										<h3 className="text-lg font-semibold flex gap-2">
											{fullName ? fullName : "User Name"}
											{isSubscribed && (
												<Image
													src={GoldenTick || "/placeholder.svg"}
													alt="GoldenTick"
													width={20}
													height={20}
												/>
											)}
										</h3>
										<p className="text-sm truncate max-w-[180px]">
											{email ? email : "User Email"}
										</p>
									</div>
								</div>

								<button className="hover:text-red-500 transition-colors cursor-pointer">
									<Trash2 className="h-5 w-5" />
								</button>
							</div>

							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								<Link href="/login">
									<Button
										className={`w-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
									>
										Add account
									</Button>
								</Link>
							</motion.div>
						</CardContent>
					</Card>
				</motion.div>
			</motion.div>

			{/* Logout Popup */}
			<LogoutPopup
				isOpen={isLogoutPopupOpen}
				onClose={handleCloseLogoutPopup}
			/>
		</div>
	);
}
