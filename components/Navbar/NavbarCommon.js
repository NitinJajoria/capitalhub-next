"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Bell,
	Menu,
	Search,
	MessageCircleMore,
	X,
	HomeIcon as House,
} from "lucide-react";
import Logo from "@/Public/Images/thecapitalhub-logo.png";
import User from "@/Public/Images/avatars/Avatar1.jpg";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import NotificationPopup from "@/components/Popup/NotificationPopup.jsx";
import { useUserDetails } from "@/hooks/useUserDetails.js";

export function Navbar({ onMenuClick, sidebarExpanded }) {
	const { currentSection } = useCurrentSection();
	const { profilePic } = useUserDetails();

	const pathname = usePathname();
	const [searchFocused, setSearchFocused] = useState(false);
	const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
	const [notificationOpen, setNotificationOpen] = useState(false);
	const [notificationCount, setNotificationCount] = useState(5);

	const toggleMobileSearch = () => {
		setMobileSearchOpen(!mobileSearchOpen);
	};

	const toggleNotifications = () => {
		setNotificationOpen(!notificationOpen);
	};

	const handleMarkAllRead = () => {
		setNotificationCount(0);
		// Handle mark all as read logic here
		console.log("Mark all notifications as read");
	};

	// Check if user is on chats page
	const isOnChatsPage = pathname?.includes("/chats");

	return (
		<>
			<motion.header
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.4 }}
				className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-none bg-[#121212] px-4"
			>
				{/* Logo and main elements */}
				<div className="flex items-center">
					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Menu
							className="md:hidden w-8 h-8 cursor-pointer mr-4 text-white"
							onClick={onMenuClick}
						/>
					</motion.div>

					<Link href="/" className="flex items-center gap-2 mr-4">
						<motion.div
							whileHover={{ rotate: 10 }}
							transition={{ type: "spring", stiffness: 300 }}
						>
							<Image
								src={Logo}
								width={45}
								height={45}
								alt="The Capital Hub"
								className="md:w-12 md:h-12 w-10 h-10"
							/>
						</motion.div>
					</Link>

					<div className="hidden md:block relative">
						<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
						<Input
							type="search"
							placeholder="Type to search"
							className="w-64 pl-8 border-none bg-[#242427] text-white"
							onFocus={() => setSearchFocused(true)}
							onBlur={() => setSearchFocused(false)}
						/>
					</div>
				</div>

				<div className="flex items-center gap-5">
					{/* Dashboard button - only show when user is on chats page */}
					{isOnChatsPage && (
						<motion.div
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.9 }}
							className="cursor-pointer"
						>
							<Link href={`/${currentSection}/home`}>
								<div className="flex items-center md:py-1 md:px-3 rounded-lg md:bg-[#242427] text-white hover:bg-[#242427] hover:text-white cursor-pointer">
									<House className="md:mr-2 md:h-4 md:w-4" />
									<span className="hidden md:block">Dashboard</span>
								</div>
							</Link>
						</motion.div>
					)}

					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						{mobileSearchOpen ? (
							<X
								className="h-8 w-8 md:hidden cursor-pointer text-white"
								onClick={toggleMobileSearch}
							/>
						) : (
							<Search
								className="h-8 w-8 md:hidden cursor-pointer text-white"
								onClick={toggleMobileSearch}
							/>
						)}
					</motion.div>

					<motion.div
						className="relative cursor-pointer"
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.9 }}
						onClick={toggleNotifications}
					>
						<Bell className="h-8 w-8 text-white" />
						{notificationCount > 0 && (
							<>
								<motion.span
									animate={{ scale: [1, 1.2, 1] }}
									transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
									className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs"
								>
									{notificationCount}
								</motion.span>
							</>
						)}
					</motion.div>

					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Link href="/chats">
							<MessageCircleMore className="h-8 w-8 cursor-pointer text-white" />
						</Link>
					</motion.div>

					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Avatar className="h-8 w-8 cursor-pointer">
							<AvatarImage src={profilePic ? profilePic : User.src} />
							<AvatarFallback>U</AvatarFallback>
						</Avatar>
					</motion.div>
				</div>
			</motion.header>

			{/* Mobile Search Bar */}
			<AnimatePresence>
				{mobileSearchOpen && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 60, opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.3 }}
						className="md:hidden bg-[#121212] px-4 py-3 border-t border-white/10"
					>
						<div className="relative">
							<Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
							<Input
								type="search"
								placeholder="Type to search"
								className="w-full pl-10 border-none bg-[#242427] text-white"
								autoFocus
							/>
						</div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Notification Popup */}
			<NotificationPopup
				isOpen={notificationOpen}
				onClose={() => setNotificationOpen(false)}
				onMarkAllRead={handleMarkAllRead}
			/>
		</>
	);
}
