import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingProfile() {
	return (
		<div className="flex flex-col md:flex-row gap-6 p-4 md:p-6 min-h-screen">
			{/* Sidebar skeleton */}
			<div className="w-full md:w-80 lg:w-96 flex-shrink-0">
				<div className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md">
					<div className="flex flex-col items-center text-center">
						<Skeleton className="h-32 w-32 rounded-full mb-4 bg-[var(--background-tertiary)]" />
						<Skeleton className="h-8 w-48 mb-2 bg-[var(--background-tertiary)]" />
						<Skeleton className="h-4 w-36 mb-2  bg-[var(--background-tertiary)]" />
						<Skeleton className="h-4 w-24 mb-4  bg-[var(--background-tertiary)]" />

						<div className="flex gap-2 mt-4 w-full">
							<Skeleton className="h-10 flex-1  bg-[var(--background-tertiary)]" />
							<Skeleton className="h-10 w-10  bg-[var(--background-tertiary)]" />
						</div>

						<div className="grid grid-cols-3 gap-4 w-full mt-6">
							<div>
								<Skeleton className="h-3 w-16 mx-auto mb-2  bg-[var(--background-tertiary)]" />
								<Skeleton className="h-5 w-10 mx-auto  bg-[var(--background-tertiary)]" />
							</div>
							<div>
								<Skeleton className="h-3 w-16 mx-auto mb-2  bg-[var(--background-tertiary)]" />
								<Skeleton className="h-5 w-10 mx-auto  bg-[var(--background-tertiary)]" />
							</div>
							<div>
								<Skeleton className="h-3 w-16 mx-auto mb-2  bg-[var(--background-tertiary)]" />
								<Skeleton className="h-5 w-10 mx-auto  bg-[var(--background-tertiary)]" />
							</div>
						</div>

						{/* <div className="w-full mt-6 border-t pt-4">
							<div className="space-y-1">
								{[1, 2, 3, 4, 5].map((i) => (
									<Skeleton key={i} className="h-8 w-full" />
								))}
							</div>
						</div> */}
					</div>
				</div>
			</div>

			{/* Main content skeleton */}
			<div className="flex-1 space-y-6">
				<div className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md">
					<Skeleton className="h-6 w-32 mb-4  bg-[var(--background-tertiary)]" />
					<Skeleton className="h-4 w-full mb-2  bg-[var(--background-tertiary)]" />
					<Skeleton className="h-4 w-full mb-2  bg-[var(--background-tertiary)]" />
					<Skeleton className="h-4 w-3/4  bg-[var(--background-tertiary)]" />
				</div>

				<div className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md">
					<Skeleton className="h-6 w-32 mb-4  bg-[var(--background-tertiary)]" />
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<Skeleton className="h-32 rounded-md  bg-[var(--background-tertiary)]" />
						<Skeleton className="h-32 rounded-md  bg-[var(--background-tertiary)]" />
					</div>
				</div>

				<div className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md">
					<Skeleton className="h-6 w-32 mb-4  bg-[var(--background-tertiary)]" />
					<div className="space-y-4">
						<Skeleton className="h-24 w-full rounded-md  bg-[var(--background-tertiary)]" />
						<Skeleton className="h-24 w-full rounded-md  bg-[var(--background-tertiary)]" />
					</div>
				</div>
			</div>
		</div>
	);
}
