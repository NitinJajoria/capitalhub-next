"use client";

import { useState, useMemo, useEffect } from "react";
import { toast } from "react-hot-toast";

// Mock data generator
const generateMockNotifications = () => {
	const users = [
		{ name: "Aman Dwivedi", avatar: "/placeholder.svg?height=40&width=40" },
		{ name: "Vishal Mishra", avatar: "/placeholder.svg?height=40&width=40" },
		{ name: "Meet Dev", avatar: "/placeholder.svg?height=40&width=40" },
		{ name: "Nitin Kumar", avatar: "/placeholder.svg?height=40&width=40" },
		{ name: "Pramod Badiger", avatar: "/placeholder.svg?height=40&width=40" },
		{ name: "Utpal doshi", avatar: "/placeholder.svg?height=40&width=40" },
	];

	const types = ["like", "connection", "comment", "share"];
	const targetTypes = ["post", "comment", "profile"];
	const actions = ["request", "accepted"];

	return Array.from({ length: 50 }, (_, index) => {
		const user = users[Math.floor(Math.random() * users.length)];
		const type = types[Math.floor(Math.random() * types.length)];
		const targetType =
			targetTypes[Math.floor(Math.random() * targetTypes.length)];
		const action =
			type === "connection"
				? actions[Math.floor(Math.random() * actions.length)]
				: null;

		// Generate dates within the last 30 days
		const daysAgo = Math.floor(Math.random() * 30);
		const hoursAgo = Math.floor(Math.random() * 24);
		const minutesAgo = Math.floor(Math.random() * 60);

		const createdAt = new Date();
		createdAt.setDate(createdAt.getDate() - daysAgo);
		createdAt.setHours(createdAt.getHours() - hoursAgo);
		createdAt.setMinutes(createdAt.getMinutes() - minutesAgo);

		return {
			id: index + 1,
			user,
			type,
			targetType,
			action,
			isRead: Math.random() > 0.3, // 70% chance of being read
			createdAt: createdAt.toISOString(),
		};
	}).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const NOTIFICATIONS_PER_PAGE = 10;

export function useNotifications() {
	const [notifications, setNotifications] = useState([]);
	const [currentPage, setCurrentPage] = useState(1);
	const [selectedFilter, setSelectedFilter] = useState("all");
	const [isLoading, setIsLoading] = useState(true);

	// Initialize notifications
	useEffect(() => {
		const timer = setTimeout(() => {
			setNotifications(generateMockNotifications());
			setIsLoading(false);
		}, 1000);

		return () => clearTimeout(timer);
	}, []);

	// Filter notifications based on selected time filter
	const filteredByTime = useMemo(() => {
		if (selectedFilter === "all") return notifications;

		if (selectedFilter === "unread") {
			return notifications.filter((notification) => !notification.isRead);
		}

		const now = new Date();
		const filterDays = {
			"1day": 1,
			"2days": 2,
			"3days": 3,
			"7days": 7,
			"10days": 10,
			"1month": 30,
		};

		const days = filterDays[selectedFilter];
		if (!days) return notifications;

		return notifications.filter((notification) => {
			const notificationDate = new Date(notification.createdAt);
			const diffTime = Math.abs(now - notificationDate);
			const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
			return diffDays <= days;
		});
	}, [notifications, selectedFilter]);

	// Paginate filtered notifications
	const filteredNotifications = useMemo(() => {
		const startIndex = (currentPage - 1) * NOTIFICATIONS_PER_PAGE;
		const endIndex = startIndex + NOTIFICATIONS_PER_PAGE;
		return filteredByTime.slice(startIndex, endIndex);
	}, [filteredByTime, currentPage]);

	const totalPages = Math.ceil(filteredByTime.length / NOTIFICATIONS_PER_PAGE);

	// Reset to first page when filter changes
	useEffect(() => {
		setCurrentPage(1);
	}, [selectedFilter]);

	const markAsRead = (notificationId) => {
		setNotifications((prev) =>
			prev.map((notification) =>
				notification.id === notificationId
					? { ...notification, isRead: true }
					: notification
			)
		);
		toast.success("Notification marked as read");
	};

	const markAllAsRead = () => {
		setNotifications((prev) =>
			prev.map((notification) => ({ ...notification, isRead: true }))
		);
		toast.success("All notifications marked as read");
	};

	return {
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
	};
}
