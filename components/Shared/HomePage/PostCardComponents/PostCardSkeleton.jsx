"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function PostCardSkeleton({ type = "content" }) {
	if (type === "content") {
		return (
			<div className="px-4 pb-4 space-y-3">
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-4 w-full" />
				<Skeleton className="h-4 w-5/6" />
				<Skeleton className="h-[200px] w-full rounded-lg" />
			</div>
		);
	}

	if (type === "comments") {
		return (
			<div className="border-t border-border px-4 py-3 space-y-4">
				<div className="flex gap-3">
					<Skeleton className="h-10 w-10 rounded-full" />
					<div className="flex-1 space-y-2">
						<Skeleton className="h-[60px] w-full" />
						<div className="flex justify-end">
							<Skeleton className="h-8 w-16" />
						</div>
					</div>
				</div>

				<Skeleton className="h-4 w-24" />

				<div className="space-y-4">
					{[1, 2].map((i) => (
						<div key={i} className="flex gap-3">
							<Skeleton className="h-8 w-8 rounded-full" />
							<div className="flex-1 space-y-2">
								<Skeleton className="h-20 w-full rounded-lg" />
								<div className="flex gap-2">
									<Skeleton className="h-3 w-16" />
									<Skeleton className="h-3 w-8" />
									<Skeleton className="h-3 w-10" />
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		);
	}

	return null;
}
