"use client";

import { motion } from "framer-motion";
import NotificationsHeader from "@/components/Shared/Notifications/NotificationsHeader.jsx";
import NotificationsFilters from "@/components/Shared/Notifications/NotificationsFilters.jsx";
import NotificationsList from "@/components/Shared/Notifications/NotificationsList.jsx";
import NotificationsPagination from "@/components/Shared/Notifications/NotificationsPagination.jsx";
import { useNotifications } from "@/components/Shared/Notifications/useNotifications.jsx";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";
import { useGetNotificationByUserQuery, useMarkNotificationAsReadMutation, useMarkAllNotificationsAsReadMutation } from "@/redux/api/startupApi";

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 },
};

export default function NotificationsPage() {
	const { userId } = useCurrentUserData();

	// RTK Query for fetching notifications
	const { 
		data: notificationsData, 
		isLoading: isNotificationsLoading, 
		isError: isNotificationsError, 
		error: notificationsError 
	} = useGetNotificationByUserQuery(userId, {
		skip: !userId,
	});



	// Process API data
	const apiNotifications = notificationsData?.data || [];

	const [markNotificationAsRead] = useMarkNotificationAsReadMutation();
	const [markAllNotificationsAsRead] = useMarkAllNotificationsAsReadMutation();
	
	// Use the updated hook with API data
	const {
		notifications,
		filteredNotifications,
		currentPage,
		totalPages,
		totalFilteredNotifications,
		startIndex,
		endIndex,
		selectedFilter,
		notificationCounts,
		isLoading: isHookLoading,
		setCurrentPage,
		setSelectedFilter,
		markAsRead,
		markAllAsRead,
	} = useNotifications(apiNotifications, markNotificationAsRead, markAllNotificationsAsRead);

	// Combined loading state
	const isLoading = isNotificationsLoading || isHookLoading;

	// Error handling
	if (isNotificationsError) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Notifications</h2>
					<p className="text-gray-600">
						{notificationsError?.message || 'Something went wrong'}
					</p>
				</div>
			</div>
		);
	}

	// Calculate unread notifications
	const unreadNotifications = notifications.filter(notification => !notification.is_read);

	return (
		<div className="min-h-screen">
			<div className="p-8">
				<motion.div
					variants={containerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-6"
				>
					<motion.div variants={itemVariants}>
						<NotificationsHeader
							totalNotifications={notifications.length}
							unreadCount={unreadNotifications.length}
							onMarkAllAsRead={markAllAsRead}
						/>
					</motion.div>

					<motion.div variants={itemVariants}>
						<NotificationsFilters
							selectedFilter={selectedFilter}
							onFilterChange={setSelectedFilter}
							notificationCounts={notificationCounts}
						/>
					</motion.div>

					<motion.div variants={itemVariants}>
						<NotificationsList
							notifications={filteredNotifications}
							isLoading={isLoading}
							onMarkAsRead={markAsRead}
						/>
					</motion.div>

					{/* Pagination info */}
					{totalFilteredNotifications > 0 && (
						<motion.div variants={itemVariants}>
							<div className="flex justify-between items-center text-sm text-gray-600 mb-4">
								<span>
									Showing {startIndex} to {endIndex} of {totalFilteredNotifications} notifications
								</span>
								<span>
									Page {currentPage} of {totalPages}
								</span>
							</div>
						</motion.div>
					)}

					{totalPages > 1 && (
						<motion.div variants={itemVariants}>
							<NotificationsPagination
								currentPage={currentPage}
								totalPages={totalPages}
								onPageChange={setCurrentPage}
							/>
						</motion.div>
					)}
				</motion.div>
			</div>
		</div>
	);
}