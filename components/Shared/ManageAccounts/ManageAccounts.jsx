"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Trash2, User } from "lucide-react";
import GoldenTick from "@/public/Images/HomeFeed/GoldenTick.svg";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { useUserDetails } from "@/hooks/useUserDetails.js";
import LogoutPopup from "@/components/Popup/LogoutPopup.jsx";

export default function ManageAccounts() {
	const { currentSection, highlightColor } = useCurrentSection();
	const { fullName, profilePic, email, isAuthenticated, isSubscribed } =
		useUserDetails();
	const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);
	const [activeTab, setActiveTab] = useState("account");
	const [user, setUser] = useState({
		firstName: "",
		lastName: "",
		email: "",
		profilePicture: "",
		verified: false,
	});

	// Password change state
	const [passwordData, setPasswordData] = useState({
		oldPassword: "",
		newPassword: "",
		confirmPassword: "",
	});

	// Load user data from localStorage only after component mounts
	useEffect(() => {
		const storedUser = localStorage.getItem("loggedInUser");
		if (storedUser) {
			try {
				setUser(JSON.parse(storedUser));
			} catch (error) {
				console.error("Error parsing user data:", error);
			}
		}
	}, []);

	const handlePasswordChange = (e) => {
		const { name, value } = e.target;
		setPasswordData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSavePassword = (e) => {
		e.preventDefault();
		// Validate passwords
		if (passwordData.newPassword !== passwordData.confirmPassword) {
			alert("New passwords don't match");
			return;
		}

		// Submit password change
		console.log("Password change submitted:", passwordData);
		// Reset form
		setPasswordData({
			oldPassword: "",
			newPassword: "",
			confirmPassword: "",
		});
	};

	const handleLogout = () => {
		setIsLogoutPopupOpen(true);
	};

	const handleViewProfile = () => {
		console.log("Viewing profile...");
		// Implement profile view navigation
	};

	const handleAddAccount = () => {
		console.log("Adding account...");
		// Implement add account logic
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
		<div className="p-4 md:p-8 mt-20">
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
								<User className="h-5 w-5 " />
							</div>
							<CardTitle className="">Change Password</CardTitle>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSavePassword} className="space-y-4">
								<div className="space-y-2">
									<label htmlFor="oldPassword" className="text-sm">
										Old Password
									</label>
									<Input
										id="oldPassword"
										name="oldPassword"
										type="password"
										value={passwordData.oldPassword}
										onChange={handlePasswordChange}
										className="bg-[#1e1e1e] border-[#333333] "
										required
									/>
								</div>

								<div className="space-y-2">
									<label htmlFor="newPassword" className="text-sm">
										New Password
									</label>
									<Input
										id="newPassword"
										name="newPassword"
										type="password"
										value={passwordData.newPassword}
										onChange={handlePasswordChange}
										className="bg-[#1e1e1e] border-[#333333] "
										required
									/>
								</div>

								<div className="space-y-2">
									<label htmlFor="confirmPassword" className="text-sm">
										Confirm Password
									</label>
									<Input
										id="confirmPassword"
										name="confirmPassword"
										type="password"
										value={passwordData.confirmPassword}
										onChange={handlePasswordChange}
										className="bg-[#1e1e1e] border-[#333333] "
										required
									/>
								</div>

								<motion.div
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
									className="pt-2"
								>
									<Button
										type="submit"
										className={`w-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 `}
									>
										Save Changes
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
								<User className="h-5 w-5 " />
							</div>
							<CardTitle className="">Present account</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center gap-4 mb-6">
								<div className="relative">
									<Avatar className="h-12 w-12">
										<AvatarImage src={profilePic} alt={fullName} />
										<AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
									</Avatar>
									{/* {user.verified && (
										<div
											className={`absolute -right-1 -bottom-1 bg-${highlightColor}-500 rounded-full p-1`}
										>
											<Check className="h-3 w-3 " />
										</div>
									)} */}
								</div>
								<div>
									<h3 className="text-lg font-semibold flex gap-2">
										{fullName ? fullName : "User Name"}
										{isSubscribed && (
											<Image
												src={GoldenTick}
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
								<User className="h-5 w-5 " />
							</div>
							<CardTitle className="">Accounts</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center gap-4">
									<div className="relative">
										<Avatar className="h-12 w-12">
											<AvatarImage src={profilePic} alt={fullName} />
											<AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
										</Avatar>
									</div>
									<div>
										<h3 className="text-lg font-semibold flex gap-2">
											{fullName ? fullName : "User Name"}
											{isSubscribed && (
												<Image
													src={GoldenTick}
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

								<button className=" hover:text-red-500 transition-colors cursor-pointer">
									<Trash2 className="h-5 w-5" />
								</button>
							</div>

							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								<Link href="/login">
									<Button
										onClick={handleAddAccount}
										className="w-full bg-[#333333] hover:bg-[#444444] cursor-pointer"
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
