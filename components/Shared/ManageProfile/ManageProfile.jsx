"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Trash2, User } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function ManageProfile() {
	const { currentSection, highlightColor } = useCurrentSection();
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
		console.log("Logging out...");
		// Implement logout logic
	};

	const handleViewProfile = () => {
		console.log("Viewing profile...");
		// Implement profile view navigation
	};

	const handleAddAccount = () => {
		console.log("Adding account...");
		// Implement add account logic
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
								<User className="h-5 w-5 text-white" />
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
										className="bg-[#1e1e1e] border-[#333333] text-white"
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
										className="bg-[#1e1e1e] border-[#333333] text-white"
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
										className="bg-[#1e1e1e] border-[#333333] text-white"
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
										className={`w-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 text-white`}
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
								<User className="h-5 w-5 text-white" />
							</div>
							<CardTitle className="">Present account</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center gap-4 mb-6">
								<div className="relative">
									<Image
										src={
											user.profilePicture ||
											"/placeholder.svg?height=60&width=60"
										}
										alt={user.firstName || "User"}
										width={60}
										height={60}
										className="rounded-full w-14 h-14"
									/>
									{user.verified && (
										<div
											className={`absolute -right-1 -bottom-1 bg-${highlightColor}-500 rounded-full p-1`}
										>
											<Check className="h-3 w-3 text-white" />
										</div>
									)}
								</div>
								<div>
									<h3 className="text-lg font-semibold">
										{user.firstName && user.lastName
											? `${user.firstName} ${user.lastName}`
											: "Nitin Kumar"}
										{user.verified && (
											<span className={`ml-2 text-${highlightColor}-500`}>
												✓
											</span>
										)}
									</h3>
									<p className="text-sm text-gray-400">
										{user.email || "nitinjajoria97@gmail.com"}
									</p>
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<motion.div
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									<Button
										onClick={handleViewProfile}
										className={`w-full bg-${highlightColor}-500 hover:bg-[#e04e00] text-white`}
									>
										View profile
									</Button>
								</motion.div>

								<motion.div
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									<Button
										onClick={handleLogout}
										className="w-full bg-red-600 hover:bg-red-700 text-white"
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
								<User className="h-5 w-5 text-white" />
							</div>
							<CardTitle className="">Accounts</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center gap-4">
									<div className="relative">
										{/* <div className="w-3 h-3 bg-red-500 rounded-full absolute -top-1 -left-1 z-10"></div> */}
										<Image
											src={
												user.profilePicture ||
												"/placeholder.svg?height=50&width=50"
											}
											alt={user.firstName || "User"}
											width={50}
											height={50}
											className="rounded-full w-12 h-12"
										/>
									</div>
									<div>
										<h3 className="text-lg font-semibold">
											{user.firstName && user.lastName
												? `${user.firstName} ${user.lastName}`
												: "Nitin Kumar"}
											{user.verified && (
												<span className={`ml-2 text-${highlightColor}-500`}>
													✓
												</span>
											)}
										</h3>
										<p className="text-sm text-gray-400 truncate max-w-[180px]">
											{user.email || "nitinjajoria97@gmail.com"}
										</p>
									</div>
								</div>

								<button className="text-gray-400 hover:text-red-500 transition-colors">
									<Trash2 className="h-5 w-5" />
								</button>
							</div>

							<motion.div
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
							>
								<Button
									onClick={handleAddAccount}
									className="w-full bg-[#333333] hover:bg-[#444444] text-white"
								>
									Add account
								</Button>
							</motion.div>
						</CardContent>
					</Card>
				</motion.div>
			</motion.div>
		</div>
	);
}
