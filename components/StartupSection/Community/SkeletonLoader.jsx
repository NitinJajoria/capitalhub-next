"use client";

import { motion } from "framer-motion";

export function CommunityCardSkeleton() {
	return (
		<div className="rounded-lg border border-white/20 bg-[var(--background-primary)] text-card-foreground shadow-sm overflow-hidden">
			<div className="flex flex-col gap-3">
				<div className="w-32 h-32 bg-[var(--background-secondary)] rounded-full mt-4 mx-auto animate-pulse" />
				<div className="p-4 space-y-3">
					<div className="h-5 w-3/4 bg-[var(--background-secondary)] animate-pulse rounded" />
					<div className="h-4 w-1/2 bg-[var(--background-secondary)] animate-pulse rounded" />
					<div className="h-4 w-5/6 bg-[var(--background-secondary)] animate-pulse rounded" />
					<div className="h-9 w-full bg-[var(--background-secondary)] animate-pulse rounded mt-4" />
				</div>
			</div>
		</div>
	);
}

export function CommunityGridSkeleton({ count = 6 }) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
		>
			{Array(count)
				.fill(0)
				.map((_, index) => (
					<CommunityCardSkeleton key={index} />
				))}
		</motion.div>
	);
}

export function CommunityDetailsSkeleton() {
	return (
		<div className="space-y-6">
			<div className="flex items-center gap-4">
				<div className="h-16 w-16 rounded-full bg-muted animate-pulse" />
				<div className="space-y-2">
					<div className="h-6 w-48 bg-muted animate-pulse rounded" />
					<div className="h-4 w-32 bg-muted animate-pulse rounded" />
				</div>
			</div>
			<div className="h-4 w-full bg-muted animate-pulse rounded" />
			<div className="h-4 w-5/6 bg-muted animate-pulse rounded" />
			<div className="h-4 w-4/6 bg-muted animate-pulse rounded" />
			<div className="grid grid-cols-2 gap-4">
				<div className="h-24 bg-muted animate-pulse rounded" />
				<div className="h-24 bg-muted animate-pulse rounded" />
			</div>
		</div>
	);
}
