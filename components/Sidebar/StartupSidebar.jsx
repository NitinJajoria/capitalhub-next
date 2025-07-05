"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
	Home,
	Building2,
	Compass,
	Link as LinkIcon,
	BookOpen,
	Users,
	Calendar,
	Wallet,
	HelpCircle,
	LogOut,
	ChevronDown,
	Plus,
	Check,
	CheckCheck,
} from "lucide-react";
import { SiSpotlight } from "react-icons/si";
import { CiBullhorn } from "react-icons/ci";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggleSidebar } from "@/components/Shared/ThemeToggle/ThemeToggleSidebar";
import User from "@/Public/Images/avatars/Avatar1.jpg";
import LogoutPopup from "@/components/Popup/LogoutPopup.jsx";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";

export function Sidebar({ className, isExpanded, onHoverChange, ...props }) {
	const pathname = usePathname();
	const { fullName, isAuthenticated, profilePic, userName } = useCurrentUserData();

	const [isHovered, setIsHovered] = useState(false);
	const [openSubMenu, setOpenSubMenu] = useState(null);
	const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);
	const sidebarRef = useRef(null);

	// Navigation items
	const navItems = [
		{ title: "Home", icon: Home, url: "/startup/home" },
		{ title: "Company", icon: Building2, url: "/startup/company" },
		{ title: "Explore", icon: Compass, url: "/startup/explore" },
		// { title: "OneLink", icon: LinkIcon, url: "/startup/one-link" },
		{ title: "Spotlight", icon: SiSpotlight, url: "/startup/spotlight" },
		{ title: "Resources", icon: BookOpen, url: "/startup/resources" },
		{ title: "Campaign", icon: CiBullhorn, url: "/startup/campaign" },
		{
			title: "Community",
			icon: Users,
			url: "#",
			hasDropdown: true,
			subMenu: [
				{ title: "Create a Community", url: "/startup/community/create" },
				{ title: "My Communities", url: "/startup/community/my-communities" },
				{ title: "Explore Communities", url: "/startup/community/explore" },
			],
		},
		{
			title: "Meetings",
			icon: Calendar,
			url: "#",
			hasDropdown: true,
			subMenu: [
				{ title: "Events", url: "/startup/events" },
				{ title: "Booked Events", url: "/startup/booked-events" },
				{ title: "Availability", url: "/startup/availability" },
				{ title: "Webinars", url: "/startup/webinars" },
				{ title: "Priority DMs", url: "/startup/priority-dms" },
			],
		},
		{ title: "Payments", icon: Wallet, url: "/startup/payments" },
		{ title: "Help", icon: HelpCircle, url: "/startup/help" },
		{ title: "Log out", icon: LogOut, url: "#", isLogout: true },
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

	const toggleSubMenu = (index) => {
		setOpenSubMenu(openSubMenu === index ? null : index);
	};

	// Handle navigation item click
	const handleNavItemClick = (e, item, index) => {
		if (item.isLogout) {
			e.preventDefault(); // Prevent navigation for logout
			setIsLogoutPopupOpen(true); // Open logout popup
		} else if (item.hasDropdown) {
			e.preventDefault(); // Prevent navigation for dropdown items
			toggleSubMenu(index);
		}
		// For regular navigation items, let the Link handle the navigation
	};

	// Close logout popup
	const handleCloseLogoutPopup = () => {
		setIsLogoutPopupOpen(false);
	};

	return (
		<>
			<motion.div
				initial={{ x: -65 }}
				animate={{
					x: 0,
					width: isCollapsed ? 65 : 180,
				}}
				transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
				ref={sidebarRef}
				className={cn(
					"fixed left-0 top-[64px] bg-[#121212] text-white border-r-0 h-full",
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
											src={profilePic ? profilePic : User.src}
											alt="Profile"
											className="object-cover"
										/>
										<AvatarFallback className="bg-orange-500">
											NK
										</AvatarFallback>
									</Avatar>
								</motion.div>
								<div className="absolute bottom-0 right-0 bg-yellow-500 rounded-full p-0.5">
									<Check className="w-4 h-4" />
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
												{fullName}
											</span>
											<CheckCheck className="w-4 h-4 text-[#FFD700]" />
										</div>
										<span className="text-xs text-gray-400">{userName}</span>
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
												isCollapsed ? "justify-center" : "justify-between",
												pathname === item.url
													? "bg-white/10 text-orange-500"
													: "text-white hover:bg-white/10 hover:text-orange-500"
											)}
											onClick={(e) => handleNavItemClick(e, item, index)}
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

										{/* Submenu Items */}
										<AnimatePresence>
											{!isCollapsed &&
												item.hasDropdown &&
												openSubMenu === index && (
													<motion.div
														initial={{ opacity: 0, height: 0 }}
														animate={{ opacity: 1, height: "auto" }}
														exit={{ opacity: 0, height: 0 }}
														transition={{ duration: 0.3 }}
														className="ml-5 flex flex-col space-y-1"
													>
														{item.subMenu.map((subItem) => (
															<Link
																key={subItem.title}
																href={subItem.url}
																className={cn(
																	"text-sm rounded-md px-3 py-1 transition-colors",
																	pathname === subItem.url
																		? "bg-white/10 text-orange-500"
																		: "text-gray-300 hover:bg-white/10"
																)}
															>
																{subItem.title}
															</Link>
														))}
													</motion.div>
												)}
										</AnimatePresence>
									</motion.div>
								))}
							</div>
						</div>
					</div>
				</div>
			</motion.div>

			{/* Logout Popup */}
			<LogoutPopup
				isOpen={isLogoutPopupOpen}
				onClose={handleCloseLogoutPopup}
			/>
		</>
	);
}
