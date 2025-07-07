"use client";

import { Bell, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCurrentSection } from "@/hooks/useCurrentSection";


export default function NotificationsHeader({
	totalNotifications,
	unreadCount,
	onMarkAllAsRead,
}) {
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";
	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

		
	return (
		<div className="flex items-center justify-between p-2 bg-[var(--background-primary)] rounded-lg">
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-3">
					<div className={`p-2 rounded-lg ${highlightBgClass}/50`}>
						<Bell className={`w-6 h-6 ${highlightColorClass}`} />
					</div>
					<div>
						<h1 className="text-2xl font-bold">Notifications</h1>
						<div className="text-md">
							{totalNotifications} total notifications
							{unreadCount > 0 && (
								<Badge
									variant="secondary"
									className={`ml-2 ${highlightBgClass}`}
								>
									{unreadCount} unread
								</Badge>
							)}
						</div>
					</div>
				</div>
			</div>

			{unreadCount > 0 && (
				<Button
					onClick={onMarkAllAsRead}
					variant="outline"
					className={`border-white/20 cursor-pointer ${highlightBgClass} ${highlightHoverClass}`}
				>
					<CheckCheck className="w-4 h-4 mr-2" />
					Mark all as read
				</Button>
			)}
		</div>
	);
}
