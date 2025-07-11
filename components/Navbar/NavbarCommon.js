"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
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
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";
import SearchBox from "@/components/Navbar/components/SearchBox.jsx";
import { useGetNotificationByUserQuery, useMarkAllNotificationsAsReadMutation } from "@/redux/api/startupApi.js";

/**
 * Dashboard Navigation Button Component
 */
const DashboardButton = ({ currentSection, isVisible }) => {
	if (!isVisible) return null;

	return (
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
	);
};

/**
 * Mobile Search Toggle Button Component
 */
const MobileSearchToggle = ({ mobileSearchOpen, toggleMobileSearch }) => (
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
);

/**
 * Notification Bell Component
 */
const NotificationBell = ({ notificationCount, toggleNotifications }) => (
	<motion.div
		className="relative cursor-pointer"
		whileHover={{ scale: 1.1 }}
		whileTap={{ scale: 0.9 }}
		onClick={toggleNotifications}
	>
		<Bell className="h-8 w-8 text-white" />
		{notificationCount > 0 && (
			<motion.span
				animate={{ scale: [1, 1.2, 1] }}
				transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
				className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs"
			>
				{notificationCount}
			</motion.span>
		)}
	</motion.div>
);

/**
 * User Avatar Component
 */
const UserAvatar = ({ profilePic }) => (
	<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
		<Link href="accounts">
			<Avatar className="h-8 w-8 cursor-pointer">
				<AvatarImage src={profilePic ? profilePic : User.src} />
				<AvatarFallback>U</AvatarFallback>
			</Avatar>
		</Link>
	</motion.div>
);

/**
 * Mobile Search Bar Component
 */
const MobileSearchBar = ({ mobileSearchOpen }) => (
	<AnimatePresence>
		{mobileSearchOpen && (
			<motion.div
				initial={{ height: 0, opacity: 0 }}
				animate={{ height: "auto", opacity: 1 }}
				exit={{ height: 0, opacity: 0 }}
				transition={{ duration: 0.3 }}
				className="md:hidden bg-[#121212] px-4 py-3 border-t border-white/10"
			>
				<SearchBox
					className="w-full"
					placeholder="Search users..."
					isMobile={true}
				/>
			</motion.div>
		)}
	</AnimatePresence>
);

/**
 * Main Navbar Component
 */
export function Navbar({ onMenuClick, sidebarExpanded }) {
	const { currentSection } = useCurrentSection();
	const { profilePic, userId } = useCurrentUserData();

	const pathname = usePathname();
	

	// State management
	const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
	const [notificationOpen, setNotificationOpen] = useState(false);

	// RTK Query for notifications
	const { 
		data: notificationsData, 
		isLoading: isNotificationsLoading, 
		isError: isNotificationsError, 
		error: notificationsError 
	} = useGetNotificationByUserQuery(
		 userId , 
		{
			skip: !userId, 
		}
	);

	// Process notifications data
	const notifications = notificationsData?.data || [];
	const unreadNotifications = notifications.filter(notification => !notification.is_read);
	const notificationCount = unreadNotifications.length;

	// Event handlers
	const toggleMobileSearch = () => {
		setMobileSearchOpen(!mobileSearchOpen);
	};

	const toggleNotifications = () => {
		setNotificationOpen(!notificationOpen);
	};

	const [markAllNotificationsAsRead]= useMarkAllNotificationsAsReadMutation()
	const handleMarkAllRead = async () => {
		await markAllNotificationsAsRead()
	};

	// Computed values
	const isOnChatsPage = pathname?.includes("/chats");

	return (
		<>
			<motion.header
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.4 }}
				className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-none bg-[#121212] px-4"
			>
				{/* Left Section - Logo and Search */}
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

					{/* Desktop Search */}
					<SearchBox className="hidden md:block w-64" />
				</div>

				{/* Right Section - Navigation Items */}
				<div className="flex items-center gap-5">
					<DashboardButton
						currentSection={currentSection}
						isVisible={isOnChatsPage}
					/>

					<MobileSearchToggle
						mobileSearchOpen={mobileSearchOpen}
						toggleMobileSearch={toggleMobileSearch}
					/>

					<NotificationBell
						notificationCount={notificationCount}
						toggleNotifications={toggleNotifications}
					/>

					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Link href="/chats">
							<MessageCircleMore className="h-8 w-8 cursor-pointer text-white" />
						</Link>
					</motion.div>

					<UserAvatar profilePic={profilePic} />
				</div>
			</motion.header>

			<MobileSearchBar mobileSearchOpen={mobileSearchOpen} />

			{/* Notification Popup */}
			<NotificationPopup
				isOpen={notificationOpen}
				onClose={() => setNotificationOpen(false)}
				onMarkAllRead={handleMarkAllRead}
				notifications={notifications}
				isLoading={isNotificationsLoading}
				isError={isNotificationsError}
				error={notificationsError}
			/>
		</>
	);
}