"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function LoadingSkeleton() {
	return (
		<div className="space-y-6">
			<div className="mb-6">
				<Skeleton className="h-10 w-32 bg-[var(--background-secondary)]" />
			</div>

			<Card className="p-6 bg-[var(--background-primary)] border-white/20">
				<div className="flex items-start gap-6">
					<Skeleton className="w-32 h-32 rounded-xl bg-[var(--background-secondary)]" />
					<div className="flex-1">
						<Skeleton className="h-8 w-64 mb-2 bg-[var(--background-secondary)]" />
						<Skeleton className="h-5 w-32 mb-4 bg-[var(--background-secondary)]" />
						<Skeleton className="h-20 w-full mb-4 bg-[var(--background-secondary)]" />
						<div className="flex gap-2">
							<Skeleton className="h-10 w-32 bg-[var(--background-secondary)]" />
							<Skeleton className="h-10 w-40 bg-[var(--background-secondary)]" />
						</div>
					</div>
				</div>
			</Card>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
				{[1, 2, 3, 4, 5, 6].map((i) => (
					<Card
						key={i}
						className="p-4 bg-[var(--background-primary)] border-white/20"
					>
						<Skeleton className="h-16 w-full bg-[var(--background-secondary)]" />
					</Card>
				))}
			</div>

			<Card className="p-6 bg-[var(--background-primary)] border-white/20">
				<Skeleton className="h-64 w-full bg-[var(--background-secondary)]" />
			</Card>
		</div>
	);
}
