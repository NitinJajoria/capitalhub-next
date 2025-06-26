"use client";

import { motion, AnimatePresence } from "framer-motion";
import NotificationCard from "@/components/Shared/Notifications/NotificationCard.jsx";
import NotificationsEmpty from "@/components/Shared/Notifications/NotificationsEmpty.jsx";
import NotificationsLoading from "@/components/Shared/Notifications/NotificationsLoading.jsx";

export default function NotificationsList({
	notifications,
	isLoading,
	onMarkAsRead,
}) {
	if (isLoading) {
		return <NotificationsLoading />;
	}

	if (notifications.length === 0) {
		return <NotificationsEmpty />;
	}

	return (
		<div className="space-y-3">
			<AnimatePresence>
				{notifications.map((notification, index) => (
					<motion.div
						key={notification.id}
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
						transition={{ delay: index * 0.05 }}
					>
						<NotificationCard
							notification={notification}
							onMarkAsRead={onMarkAsRead}
						/>
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	);
}
