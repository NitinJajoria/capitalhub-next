"use client";

import { useState, useMemo, useEffect } from "react";
import { toast } from "react-hot-toast";

const NOTIFICATIONS_PER_PAGE = 10;

export function useNotifications(apiNotifications, markNotificationAsRead, markAllNotificationsAsRead) {
	const [notifications, setNotifications] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [selectedFilter, setSelectedFilter] = useState("all");
	const [isLoading, setIsLoading] = useState(false);
	useEffect(() => {
		if (apiNotifications && apiNotifications.length > 0) {
			const transformedNotifications = apiNotifications.map(notification => ({
				...notification,
				is_read: notification.is_read,
				// createdAt: notification.createdAt || notification.created_at || notification.timestamp,
			}));
			const sortedNotifications = transformedNotifications.sort(
				(a, b) => new Date(b.createdAt) - new Date(a.createdAt)
			);

			setNotifications(sortedNotifications);
		} else {
			setNotifications([]);
		}
	}, [apiNotifications]);

	// Filter notifications based on selected time filter
	const filteredByTime = useMemo(() => {
		if (!notifications.length) return [];

		if (selectedFilter === "all") return notifications;

		if (selectedFilter === "unread") {
			return notifications.filter((notification) => !notification.is_read);
		}

		const filterLabels = {
			"1day": "1 day",
			"2days": "2 days",
			"3days": "3 days",
			"7days": "7 days",
			"10days": "10 days",
			"1month": "1 month",
		};

		const filterPrefix = filterLabels[selectedFilter];
		if (!filterPrefix) return notifications;

		return notifications.filter((notification) =>
			notification.date?.toLowerCase().startsWith(filterPrefix)
		);
	}, [notifications, selectedFilter]);

	const filteredNotifications = useMemo(() => {
		const startIndex = (currentPage - 1) * NOTIFICATIONS_PER_PAGE;
		const endIndex = startIndex + NOTIFICATIONS_PER_PAGE;
		return filteredByTime.slice(startIndex, endIndex);
	}, [filteredByTime, currentPage]);

	// Calculate pagination info
	const totalPages = Math.ceil(filteredByTime.length / NOTIFICATIONS_PER_PAGE);
	const totalFilteredNotifications = filteredByTime.length;
	const startIndex = (currentPage - 1) * NOTIFICATIONS_PER_PAGE;
	const endIndex = Math.min(startIndex + NOTIFICATIONS_PER_PAGE, totalFilteredNotifications);

	useEffect(() => {
		setCurrentPage(1);
	}, [selectedFilter]);

	const handlePageChange = (page) => {
		setCurrentPage(page);
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	// Mark single notification as read
	const markAsRead = async (notificationId) => {
		try {
			// Optimistically update local state
			// setNotifications((prev) =>
			// 	prev.map((notification) =>
			// 		notification.id === notificationId
			// 			? { ...notification, is_read: true }
			// 			: notification
			// 	)
			// );
			// Call RTK mutation
			await markNotificationAsRead(notificationId)


			toast.success("Notification marked as read");
		} catch (error) {
			console.error("Failed to mark notification as read:", error);
			toast.error("Failed to mark as read");
		}
	};


	// Mark all notifications as read
	const markAllAsRead = async () => {
		// setNotifications((prev) =>
		// 	prev.map((notification) => ({ 
		// 		...notification, 
		// 	}))
		// );
		await markAllNotificationsAsRead()

		toast.success("All notifications marked as read");
	};

	const notificationCounts = useMemo(() => {
		return {
			all: notifications.length,
			unread: notifications.filter(n => !n.is_read).length,
			"1day": notifications.filter(n => n.date.startsWith("1 day")).length,
			"2days": notifications.filter(n => n.date.startsWith("2 days")).length,
			"3days": notifications.filter(n => n.date.startsWith("3 days")).length,
			"7days": notifications.filter(n => n.date.startsWith("7 days")).length,
			"10days": notifications.filter(n => n.date.startsWith("10 days")).length,
			"1month": notifications.filter(n => n.date.startsWith("1 month")).length,
		};
	}, [notifications]);

	return {
		notifications,
		filteredNotifications,
		allFilteredNotifications: filteredByTime,
		currentPage,
		totalPages,
		totalFilteredNotifications,
		startIndex: startIndex + 1, 
		endIndex,
		selectedFilter,
		notificationCounts,
		isLoading,
		setCurrentPage: handlePageChange,
		setSelectedFilter,
		markAsRead,
		markAllAsRead,
	};
}

// Helper function to check if date is within specified days
// function isWithinDays(date, days) {
// 	const now = new Date();
// 	const targetDate = new Date(date);
// 	const diffTime = Math.abs(now - targetDate);
// 	const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
// 	return diffDays <= days;
// }