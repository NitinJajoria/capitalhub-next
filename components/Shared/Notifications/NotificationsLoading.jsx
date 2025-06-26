"use client";

export default function NotificationsLoading() {
	return (
		<div className="space-y-3">
			{Array.from({ length: 10 }).map((_, index) => (
				<div
					key={index}
					className="bg-[var(--background-primary)] rounded-lg p-4 border border-white/20 animate-pulse"
				>
					<div className="flex items-start gap-3">
						<div className="w-12 h-12 bg-[var(--background-secondary)] rounded-full" />
						<div className="flex-1 space-y-2">
							<div className="h-4 bg-[var(--background-secondary)] rounded w-1/4" />
							<div className="h-3 bg-[var(--background-secondary)] rounded w-3/4" />
							<div className="h-3 bg-[var(--background-secondary)] rounded w-1/2" />
						</div>
						<div className="w-6 h-6 bg-[var(--background-secondary)] rounded" />
					</div>
				</div>
			))}
		</div>
	);
}
