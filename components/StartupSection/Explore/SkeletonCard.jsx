"use client";

import { motion } from "framer-motion";

const SkeletonCard = ({ type }) => {
	const skeletonVariants = {
		loading: {
			opacity: [0.5, 1, 0.5],
			transition: {
				duration: 1.5,
				repeat: Number.POSITIVE_INFINITY,
				ease: "easeInOut",
			},
		},
	};

	return (
		<motion.div
			className="border-none rounded-lg overflow-hidden bg-[var(--background-primary)] mb-6"
			variants={skeletonVariants}
			animate="loading"
		>
			<div className="p-6">
				<div className="flex items-start gap-4">
					{/* Logo skeleton */}
					<div className="w-16 h-16 bg-[var(--background-secondary)] rounded-lg flex-shrink-0 animate-pulse" />

					<div className="flex-1">
						<div className="flex justify-between items-start">
							<div className="flex-1">
								{/* Title skeleton */}
								<div className="h-6 bg-[var(--background-secondary)] rounded w-48 mb-2 animate-pulse" />
								{/* Tagline skeleton */}
								<div className="h-4 bg-[var(--background-secondary)] rounded w-64 animate-pulse" />
							</div>

							{/* Action buttons skeleton */}
							<div className="flex gap-4">
								{type === "investor" && (
									<div className="h-10 w-24 bg-[var(--background-secondary)] rounded animate-pulse" />
								)}
								<div className="h-10 w-48 bg-[var(--background-secondary)] rounded animate-pulse" />
								{type === "investor" && (
									<div className="h-10 w-40 bg-[var(--background-secondary)] rounded animate-pulse" />
								)}
							</div>
						</div>

						{/* Meta info skeleton */}
						<div className="flex flex-wrap gap-3 mt-3">
							<div className="h-4 bg-[var(--background-secondary)] rounded w-20 animate-pulse" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-24 animate-pulse" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-16 animate-pulse" />
							<div className="h-4 bg-[var(--background-secondary)] rounded w-28 animate-pulse" />
						</div>
					</div>
				</div>

				{/* Description skeleton */}
				<div className="mt-4">
					<div className="h-4 bg-[var(--background-secondary)] rounded w-32 mb-2 animate-pulse" />
					<div className="space-y-2">
						<div className="h-3 bg-[var(--background-secondary)] rounded w-full animate-pulse" />
						<div className="h-3 bg-[var(--background-secondary)] rounded w-4/5 animate-pulse" />
						<div className="h-3 bg-[var(--background-secondary)] rounded w-3/4 animate-pulse" />
					</div>
				</div>

				{/* Metrics skeleton */}
				<div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
					{[1, 2, 3].map((i) => (
						<div
							key={i}
							className="bg-[var(--background-secondary)] p-4 rounded-lg"
						>
							<div className="h-3 bg-[var(--background-tertiary)] rounded w-16 mb-2 animate-pulse" />
							<div className="h-6 bg-[var(--background-tertiary)] rounded w-24 animate-pulse" />
						</div>
					))}
				</div>

				{/* Key focus skeleton */}
				<div className="mt-4">
					<div className="h-4 bg-[var(--background-secondary)] rounded w-24 mb-2 animate-pulse" />
					<div className="flex flex-wrap gap-2">
						{[1, 2, 3, 4].map((i) => (
							<div
								key={i}
								className="h-6 bg-[var(--background-secondary)] rounded-full w-20 animate-pulse"
							/>
						))}
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default SkeletonCard;
