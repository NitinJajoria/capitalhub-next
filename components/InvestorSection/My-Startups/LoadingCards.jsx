"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingCards({ count = 3, variant = "default" }) {
	return Array.from({ length: count }).map((_, i) => (
		<div
			key={i}
			className={variant === "past" ? "w-full" : "min-w-[300px] flex-shrink-0"}
		>
			<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm p-4 flex flex-col">
				<div className="flex items-center gap-3 mb-3">
					<Skeleton className="w-12 h-12 rounded-md bg-[var(--background-secondary)]" />
					<Skeleton className="h-6 flex-grow bg-[var(--background-secondary)]" />
				</div>
				<Skeleton className="w-3/4 h-4 mb-2 bg-[var(--background-secondary)]" />
				<Skeleton className="w-full h-16 bg-[var(--background-secondary)]" />
				{variant === "default" && (
					<div className="mt-4 pt-2 border-t border-white/20">
						<Skeleton className="w-1/2 h-4 bg-[var(--background-secondary)]" />
					</div>
				)}
			</Card>
		</div>
	));
}
