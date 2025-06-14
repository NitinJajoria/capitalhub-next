import React from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SkeletonCard = () => (
	<Card className="p-6 border-white/20 bg-[var(--background-secondary)]">
		<div className="flex items-start gap-4 mb-4">
			<Skeleton className="w-20 h-20 rounded-xl bg-[var(--background-primary)]" />
			<div className="flex-1">
				<Skeleton className="h-6 w-48 mb-2 bg-[var(--background-primary)]" />
				<Skeleton className="h-4 w-32 mb-2 bg-[var(--background-primary)]" />
				<Skeleton className="h-4 w-64 bg-[var(--background-primary)]" />
			</div>
		</div>
		<Skeleton className="h-16 w-full mb-4 bg-[var(--background-primary)]" />
		<div className="grid grid-cols-3 gap-3 mb-4">
			{[1, 2, 3].map((i) => (
				<Skeleton
					key={i}
					className="h-12 w-full bg-[var(--background-primary)]"
				/>
			))}
		</div>
		<div className="flex justify-between items-center mb-4">
			<Skeleton className="h-12 w-24 bg-[var(--background-primary)]" />
			<Skeleton className="h-12 w-24 bg-[var(--background-primary)]" />
		</div>
		<div className="flex justify-between items-center">
			<Skeleton className="h-6 w-32 bg-[var(--background-primary)]" />
			<div className="flex gap-2">
				<Skeleton className="h-8 w-20 bg-[var(--background-primary)]" />
				<Skeleton className="h-8 w-24 bg-[var(--background-primary)]" />
			</div>
		</div>
	</Card>
);

export default SkeletonCard;
