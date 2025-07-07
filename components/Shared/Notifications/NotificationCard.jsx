"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	MoreHorizontal,
	Check,
	Heart,
	UserPlus,
	MessageCircle,
	Share,
} from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { formatDistanceToNow } from "date-fns";

const getNotificationIcon = (type) => {
	switch (type) {
		case "like":
			return <Heart className="w-4 h-4 text-red-400" />;
		case "connection":
			return <UserPlus className="w-4 h-4 text-blue-400" />;
		case "comment":
			return <MessageCircle className="w-4 h-4 text-green-400" />;
		case "share":
			return <Share className="w-4 h-4 text-purple-400" />;
		default:
			return null;
	}
};

const getNotificationText = (notification) => {
	const { type, targetType } = notification;

	switch (type) {
		case "like":
			return `liked your ${targetType}`;
		case "connection":
			return notification.action === "request"
				? "sent you a connection request"
				: "accepted your connection request";
		case "comment":
			return `commented on your ${targetType}`;
		case "share":
			return `shared your ${targetType}`;
		default:
			return notification.sub_title;
	}
};

export default function NotificationCard({ notification, onMarkAsRead }) {
	const [isHovered, setIsHovered] = useState(false);
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";
	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightBgClassOpacity20 =
		highlightColor === "lime" ? "bg-lime-600/20" : "bg-orange-600/20";

	const handleMarkAsRead = () => {
		if (!notification.is_read) {
			onMarkAsRead(notification.id);
		}
	};

	return (
		<div
			className={`
        bg-[var(--background-primary)] backdrop-blur-sm rounded-lg p-4 border transition-all duration-200 group
        ${
					notification.is_read
						? "border-white/20"
						: `border-white/20 ${highlightBgClassOpacity20}`
				}
        ${isHovered ? "bg-[var(--background-secondary)] cursor-pointer" : ""}
      `}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			<div className="flex items-start gap-3">
				<div className="relative">
					<Avatar className="w-12 h-12">
						<AvatarImage src={notification?.image || "/placeholder.svg"} />
						<AvatarFallback className="bg-[var(--background-secondary)] group-hover:bg-[var(--background-tertiary)]">
							{notification.title
								.split(" ")
								.map((n) => n[0])
								.join("")}
						</AvatarFallback>
					</Avatar>
				</div>

				<div className="flex-1 min-w-0">
					<div className="flex items-start justify-between">
						<div className="flex-1">
							<p className="font-medium">{notification?.title}</p>
							<p className="text-sm mt-1">
								{getNotificationText(notification)}
								{notification.targetType && (
									<span className={highlightColorClass}>
										{" "}
										{notification.targetType}
									</span>
								)}
							</p>
							<div className="flex items-center gap-2 mt-2">
								{/* <p className="text-xs">
									{formatDistanceToNow(new Date(notification.createdAt), {
										addSuffix: true,
									})}
								</p> */}
								<p className="text-xs">
									{notification.date}
								</p>
								<span className="">•</span>
								{/* <p className="text-xs">
									{new Date(notification.createdAt).toLocaleString()}
								</p> */}
							</div>
						</div>

						<div className="flex items-center gap-2">
							{!notification.is_read && (
								<Button
									size="sm"
									variant="ghost"
									onClick={handleMarkAsRead}
									className=""
								>
									<Check className="w-4 h-4 curosr-pointer" />
								</Button>
							)}
							<Button size="sm" variant="ghost" className="">
								<MoreHorizontal className="w-4 h-4" />
							</Button>
						</div>
					</div>

					{!notification.is_read && (
						<div
							className={`w-2 h-2 ${highlightBgClass} rounded-full absolute top-4 right-4`}
						/>
					)}
				</div>
			</div>
		</div>
	);
}
