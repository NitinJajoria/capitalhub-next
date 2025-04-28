// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import {
// 	Home,
// 	Building2,
// 	Compass,
// 	Link as LinkIcon,
// 	BookOpen,
// 	Megaphone,
// 	Users,
// 	Calendar,
// 	Wallet,
// 	HelpCircle,
// 	LogOut,
// 	ChevronDown,
// 	Plus,
// } from "lucide-react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import { ThemeToggleSidebar } from "@/components/ThemeToggle/ThemeToggleSidebar";
// import User from "@/Public/Images/avatars/Avatar1.jpg";

// export function Sidebar({ className, isExpanded, onHoverChange, ...props }) {
// 	const [isHovered, setIsHovered] = useState(false);
// 	const sidebarRef = useRef(null);

// 	// Navigation items
// 	const navItems = [
// 		{ title: "Home", icon: Home, url: "#" },
// 		{ title: "Company", icon: Building2, url: "#" },
// 		{ title: "Explore", icon: Compass, url: "#" },
// 		{ title: "OneLink", icon: LinkIcon, url: "#" },
// 		{ title: "Resources", icon: BookOpen, url: "#" },
// 		{ title: "Campaign", icon: Megaphone, url: "#" },
// 		{
// 			title: "Community",
// 			icon: Users,
// 			url: "#",
// 			hasDropdown: true,
// 			isOpen: false,
// 		},
// 		{
// 			title: "Meetings",
// 			icon: Calendar,
// 			url: "#",
// 			hasDropdown: true,
// 			isOpen: false,
// 		},
// 		{ title: "Payments", icon: Wallet, url: "#" },
// 		{ title: "Help", icon: HelpCircle, url: "#" },
// 		{ title: "Log out", icon: LogOut, url: "#" },
// 	];

// 	// Use either prop-controlled expansion state or hover state
// 	const isCollapsed = isExpanded !== undefined ? !isExpanded : !isHovered;

// 	const handleMouseEnter = () => {
// 		setIsHovered(true);
// 		if (onHoverChange) onHoverChange(true);
// 	};

// 	const handleMouseLeave = () => {
// 		setIsHovered(false);
// 		if (onHoverChange) onHoverChange(false);
// 	};

// 	return (
// 		<aside
// 			ref={sidebarRef}
// 			className={cn(
// 				"fixed left-0 top-[64px] h-[calc(100vh-64px)] bg-[#121212] text-white border-r-0 transition-width duration-300 ease-in-out overflow-hidden",
// 				isCollapsed ? "w-[65px]" : "w-[180px]",
// 				className
// 			)}
// 			onMouseEnter={handleMouseEnter}
// 			onMouseLeave={handleMouseLeave}
// 			{...props}
// 		>
// 			{/* Header - Profile Section */}
// 			<div
// 				className={cn(
// 					"flex px-3 py-4",
// 					isCollapsed ? "items-center" : "items-start"
// 				)}
// 			>
// 				<div
// 					className={cn(
// 						"flex flex-col items-center gap-3 w-full border-b border-white/20 pb-3",
// 						isCollapsed ? "justify-center" : "justify-start"
// 					)}
// 				>
// 					<div className="relative">
// 						<Avatar
// 							className={cn(
// 								"border-2 border-yellow-500 rounded-full",
// 								isCollapsed ? "h-12 w-12" : "h-16 w-16"
// 							)}
// 						>
// 							<AvatarImage
// 								src={User.src}
// 								alt="Profile"
// 								className="object-cover"
// 							/>
// 							<AvatarFallback className="bg-orange-500">NK</AvatarFallback>
// 						</Avatar>
// 						<div className="absolute bottom-0 right-0 bg-yellow-500 rounded-full p-0.5">
// 							<svg
// 								width="10"
// 								height="10"
// 								viewBox="0 0 24 24"
// 								fill="none"
// 								xmlns="http://www.w3.org/2000/svg"
// 							>
// 								<path
// 									d="M20.25 6.75L9.75 17.25L4.5 12"
// 									stroke="black"
// 									strokeWidth="2"
// 									strokeLinecap="round"
// 									strokeLinejoin="round"
// 								/>
// 							</svg>
// 						</div>
// 					</div>

// 					{!isCollapsed && (
// 						<div className="flex flex-col text-center">
// 							<div className="flex items-center gap-1">
// 								<span className="font-semibold text-yellow-500">
// 									Nitin Kumar
// 								</span>
// 								<svg
// 									width="14"
// 									height="14"
// 									viewBox="0 0 24 24"
// 									fill="none"
// 									xmlns="http://www.w3.org/2000/svg"
// 								>
// 									<path
// 										d="M20.25 6.75L9.75 17.25L4.5 12"
// 										stroke="#FFD700"
// 										strokeWidth="2"
// 										strokeLinecap="round"
// 										strokeLinejoin="round"
// 									/>
// 								</svg>
// 							</div>
// 							<span className="text-xs text-gray-400">nitin.kumar</span>
// 						</div>
// 					)}
// 				</div>
// 			</div>

// 			{/* Content */}
// 			<div className="flex-1 px-3 h-[calc(100vh-225px)] overflow-y-auto scrollbar-hide">
// 				<div className="flex flex-col gap-3 pb-4">
// 					{/* Theme Toggle */}
// 					{!isCollapsed && <ThemeToggleSidebar />}

// 					{/* Create Post Button */}
// 					{!isCollapsed && (
// 						<Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
// 							<Plus size={16} className="mr-2" />
// 							Create a post
// 						</Button>
// 					)}
// 				</div>

// 				{/* Nav Items */}
// 				<nav className="space-y-1">
// 					{navItems.map((item) => (
// 						<Link
// 							key={item.title}
// 							href={item.url}
// 							className={cn(
// 								"flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-white/10 hover:text-orange-500 transition-colors",
// 								isCollapsed ? "justify-center" : "justify-between"
// 							)}
// 						>
// 							<div className="flex items-center gap-3">
// 								<item.icon className="h-5 w-5" />
// 								{!isCollapsed && <span>{item.title}</span>}
// 							</div>
// 							{!isCollapsed && item.hasDropdown && (
// 								<ChevronDown className="h-4 w-4" />
// 							)}
// 						</Link>
// 					))}
// 				</nav>
// 			</div>
// 		</aside>
// 	);
// }

"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
	Home,
	Building2,
	Compass,
	Link as LinkIcon,
	BookOpen,
	Megaphone,
	Users,
	Calendar,
	Wallet,
	HelpCircle,
	LogOut,
	ChevronDown,
	Plus,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggleSidebar } from "@/components/ThemeToggle/ThemeToggleSidebar";
import User from "@/Public/Images/avatars/Avatar1.jpg";

export function Sidebar({ className, isExpanded, onHoverChange, ...props }) {
	const [isHovered, setIsHovered] = useState(false);
	const sidebarRef = useRef(null);

	// Navigation items
	const navItems = [
		{ title: "Home", icon: Home, url: "#" },
		{ title: "Company", icon: Building2, url: "#" },
		{ title: "Explore", icon: Compass, url: "#" },
		{ title: "OneLink", icon: LinkIcon, url: "#" },
		{ title: "Resources", icon: BookOpen, url: "#" },
		{ title: "Campaign", icon: Megaphone, url: "#" },
		{
			title: "Community",
			icon: Users,
			url: "#",
			hasDropdown: true,
			isOpen: false,
		},
		{
			title: "Meetings",
			icon: Calendar,
			url: "#",
			hasDropdown: true,
			isOpen: false,
		},
		{ title: "Payments", icon: Wallet, url: "#" },
		{ title: "Help", icon: HelpCircle, url: "#" },
		{ title: "Log out", icon: LogOut, url: "#" },
	];

	// Use either prop-controlled expansion state or hover state
	const isCollapsed = isExpanded !== undefined ? !isExpanded : !isHovered;

	const handleMouseEnter = () => {
		setIsHovered(true);
		if (onHoverChange) onHoverChange(true);
	};

	const handleMouseLeave = () => {
		setIsHovered(false);
		if (onHoverChange) onHoverChange(false);
	};

	return (
		<motion.div
			initial={{ x: -65 }}
			animate={{
				x: 0,
				width: isCollapsed ? 65 : 180,
			}}
			transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
			ref={sidebarRef}
			className={cn(
				"fixed left-0 top-[65px] bg-[#121212] text-white border-r-0 h-full",
				className
			)}
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			{...props}
		>
			<div className="flex flex-col">
				{/* Header - Profile Section */}
				<div className="px-3 py-4">
					<div
						className={cn(
							"flex flex-col items-center gap-3 w-full border-b border-white/20 pb-3",
							isCollapsed ? "justify-center" : "justify-start"
						)}
					>
						<div className="relative">
							<motion.div
								whileHover={{ scale: 1.05 }}
								transition={{ duration: 0.2 }}
							>
								<Avatar
									className={cn(
										"border-2 border-yellow-500 rounded-full",
										isCollapsed ? "h-12 w-12" : "h-16 w-16"
									)}
								>
									<AvatarImage
										src={User.src}
										alt="Profile"
										className="object-cover"
									/>
									<AvatarFallback className="bg-orange-500">NK</AvatarFallback>
								</Avatar>
							</motion.div>
							<div className="absolute bottom-0 right-0 bg-yellow-500 rounded-full p-0.5">
								<svg
									width="10"
									height="10"
									viewBox="0 0 24 24"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M20.25 6.75L9.75 17.25L4.5 12"
										stroke="black"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</div>
						</div>

						<AnimatePresence>
							{!isCollapsed && (
								<motion.div
									initial={{ opacity: 0, height: 0 }}
									animate={{ opacity: 1, height: "auto" }}
									exit={{ opacity: 0, height: 0 }}
									transition={{ duration: 0.3 }}
									className="flex flex-col text-center"
								>
									<div className="flex items-center gap-1">
										<span className="font-semibold text-yellow-500">
											Nitin Kumar
										</span>
										<svg
											width="14"
											height="14"
											viewBox="0 0 24 24"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												d="M20.25 6.75L9.75 17.25L4.5 12"
												stroke="#FFD700"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
											/>
										</svg>
									</div>
									<span className="text-xs text-gray-400">nitin.kumar</span>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>

				{/* Remaining content*/}
				<div className="flex flex-col flex-grow h-[calc(100dvh-225px)] overflow-y-auto">
					{/* Theme and Button Section */}
					<div className="px-3">
						<AnimatePresence>
							{!isCollapsed && (
								<>
									<motion.div
										initial={{ opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}
										exit={{ opacity: 0, height: 0 }}
										transition={{ duration: 0.3 }}
										className="mb-3"
									>
										<ThemeToggleSidebar />
									</motion.div>

									<motion.div
										initial={{ opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}
										exit={{ opacity: 0, height: 0 }}
										transition={{ duration: 0.3 }}
										className="mb-3"
									>
										<Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
											<Plus size={16} className="mr-2" />
											Create a post
										</Button>
									</motion.div>
								</>
							)}
						</AnimatePresence>
					</div>

					{/* Navigation Items*/}
					<div className="px-2 flex-grow pb-4">
						<div className="space-y-1">
							{navItems.map((item, index) => (
								<motion.div
									key={item.title}
									initial={{ x: -20, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									transition={{ delay: index * 0.05, duration: 0.3 }}
								>
									<Link
										href={item.url}
										className={cn(
											"flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-white/10 hover:text-orange-500 transition-colors",
											isCollapsed ? "justify-center" : "justify-between"
										)}
									>
										<div className="flex items-center gap-3">
											<item.icon className="h-5 w-5" />
											<AnimatePresence>
												{!isCollapsed && (
													<motion.span
														initial={{ opacity: 0, width: 0 }}
														animate={{ opacity: 1, width: "auto" }}
														exit={{ opacity: 0, width: 0 }}
														transition={{ duration: 0.2 }}
													>
														{item.title}
													</motion.span>
												)}
											</AnimatePresence>
										</div>
										{!isCollapsed && item.hasDropdown && (
											<ChevronDown className="h-4 w-4" />
										)}
									</Link>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</div>
		</motion.div>
	);
}
