"use client";

import { motion } from "framer-motion";
import NotificationsHeader from "@/components/Shared/Notifications/NotificationsHeader.jsx";
import NotificationsFilters from "@/components/Shared/Notifications/NotificationsFilters.jsx";
import NotificationsList from "@/components/Shared/Notifications/NotificationsList.jsx";
import NotificationsPagination from "@/components/Shared/Notifications/NotificationsPagination.jsx";
import { useNotifications } from "@/components/Shared/Notifications/useNotifications.jsx";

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
	const {
		notifications,
		filteredNotifications,
		currentPage,
		totalPages,
		selectedFilter,
		isLoading,
		setCurrentPage,
		setSelectedFilter,
		markAsRead,
		markAllAsRead,
	} = useNotifications();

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
							unreadCount={notifications.filter((n) => !n.isRead).length}
							onMarkAllAsRead={markAllAsRead}
						/>
					</motion.div>

					<motion.div variants={itemVariants}>
						<NotificationsFilters
							selectedFilter={selectedFilter}
							onFilterChange={setSelectedFilter}
							notificationCounts={{
								unread: notifications.filter((n) => !n.isRead).length,
								"1day": notifications.filter((n) =>
									isWithinDays(n.createdAt, 1)
								).length,
								"2days": notifications.filter((n) =>
									isWithinDays(n.createdAt, 2)
								).length,
								"3days": notifications.filter((n) =>
									isWithinDays(n.createdAt, 3)
								).length,
								"7days": notifications.filter((n) =>
									isWithinDays(n.createdAt, 7)
								).length,
								"10days": notifications.filter((n) =>
									isWithinDays(n.createdAt, 10)
								).length,
								"1month": notifications.filter((n) =>
									isWithinDays(n.createdAt, 30)
								).length,
							}}
						/>
					</motion.div>

					<motion.div variants={itemVariants}>
						<NotificationsList
							notifications={filteredNotifications}
							isLoading={isLoading}
							onMarkAsRead={markAsRead}
						/>
					</motion.div>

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

function isWithinDays(date, days) {
	const now = new Date();
	const targetDate = new Date(date);
	const diffTime = Math.abs(now - targetDate);
	const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
	return diffDays <= days;
}
