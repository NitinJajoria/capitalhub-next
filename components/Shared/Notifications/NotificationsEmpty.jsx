"use client";

import { Bell } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function NotificationsEmpty() {
	const { highlightColor } = useCurrentSection();

	const highlightColorClass =
		highlightColor === "lime" ? "text-lime-400" : "text-orange-400";

	return (
		<div className="text-center py-12">
			<div className="bg-[var(--background-primary)] rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
				<Bell className={`w-8 h-8 ${highlightColorClass}`} />
			</div>
			<h3 className="text-lg font-semibold mb-2">No notifications found</h3>
			<p className="">
				Try adjusting your filter or check back later for new notifications.
			</p>
		</div>
	);
}
