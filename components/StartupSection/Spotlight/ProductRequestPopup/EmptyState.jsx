"use client";

import { Calendar } from "lucide-react";

export default function EmptyState({ activeTab }) {
	return (
		<div className="flex flex-col items-center justify-center py-12 text-center">
			<div className="rounded-full bg-muted p-3">
				<Calendar className="h-6 w-6 text-muted-foreground" />
			</div>
			<h3 className="mt-4 text-lg font-medium">No requests found</h3>
			<p className="mt-2 text-sm text-muted-foreground">
				{activeTab === "all"
					? "There are no product requests at the moment."
					: `There are no ${activeTab} product requests at the moment.`}
			</p>
		</div>
	);
}
