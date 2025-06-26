"use client";

export default function UserJobsLoading() {
	return (
		<div className="space-y-4">
			{Array.from({ length: 3 }).map((_, index) => (
				<div
					key={index}
					className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6 animate-pulse"
				>
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 bg-[var(--background-secondary)] rounded-full" />
						<div className="flex-1 space-y-3">
							<div className="flex items-start justify-between">
								<div className="space-y-2">
									<div className="h-5 bg-[var(--background-secondary)] rounded w-48" />
									<div className="h-4 bg-[var(--background-secondary)] rounded w-32" />
									<div className="h-3 bg-[var(--background-secondary)] rounded w-24" />
								</div>
								<div className="w-8 h-8 bg-[var(--background-secondary)] rounded" />
							</div>
							<div className="flex gap-4">
								<div className="h-4 bg-[var(--background-secondary)] rounded w-20" />
								<div className="h-4 bg-[var(--background-secondary)] rounded w-24" />
								<div className="h-4 bg-[var(--background-secondary)] rounded w-20" />
								<div className="h-4 bg-[var(--background-secondary)] rounded w-16" />
							</div>
							<div className="h-4 bg-[var(--background-secondary)] rounded w-full" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-3/4" />
							<div className="flex gap-2">
								{Array.from({ length: 4 }).map((_, i) => (
									<div
										key={i}
										className="h-6 bg-[var(--background-secondary)] rounded w-16"
									/>
								))}
							</div>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
