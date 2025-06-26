"use client";

export default function AddJobLoading() {
	return (
		<div className="space-y-6">
			{Array.from({ length: 5 }).map((_, index) => (
				<div
					key={index}
					className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm rounded-lg p-6 border animate-pulse"
				>
					<div className="h-6 bg-[var(--background-secondary)] rounded w-32 mb-6" />
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{Array.from({ length: 4 }).map((_, i) => (
							<div key={i} className="space-y-2">
								<div className="h-4 bg-[var(--background-secondary)] rounded w-24" />
								<div className="h-10 bg-[var(--background-secondary)] rounded" />
							</div>
						))}
					</div>
				</div>
			))}
		</div>
	);
}
