"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import useEmblaCarousel from "embla-carousel-react";
import AutoPlay from "embla-carousel-autoplay";
const dummyUrl =
	"https://res.cloudinary.com/drjt9guif/image/upload/v1739605439/TheCapitalHub/posts/images/k3eekniyiqkswisifupe.webp";

export default function CommunitiesCorner({
	pageTheme = "startup",
	communities = [],
	isLoading = false,
}) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";
	const autoplayRef = useRef(null);

	const [emblaRef, emblaApi] = useEmblaCarousel(
		{
			align: "start",
			loop: false,
			skipSnaps: false,
		},
		[
			AutoPlay({
				delay: 4000,
				stopOnInteraction: false,
				playOnInit: true,
				rootNode: (emblaRoot) => emblaRoot.parentElement,
			}),
		]
	);

	// Store autoplay instance to control it later
	useEffect(() => {
		if (emblaApi) {
			autoplayRef.current = emblaApi.plugins().autoplay;
		}
	}, [emblaApi]);

	// Handle next/prev navigation
	const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
	const scrollNext = () => emblaApi && emblaApi.scrollNext();

	// Handle mouse hover to pause/resume scrolling
	const handleMouseEnter = () => {
		if (autoplayRef.current) autoplayRef.current.stop();
	};

	const handleMouseLeave = () => {
		if (autoplayRef.current) autoplayRef.current.play();
	};

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.4 },
		},
	};

	const cardVariants = {
		hover: { scale: 1.03, transition: { duration: 0.2 } },
	};

	// Default communities data when none provided
	const defaultCommunities = [
		{
			id: "1",
			name: "Hustler's Club | Founders",
			description: "Join our vibrant community!",
			memberCount: 51,
			subscription: "free",
			image: null,
		},
		{
			id: "2",
			name: "Hustler's Club",
			description: "Join our vibrant community!",
			memberCount: 19,
			subscription: "free",
			image: null,
		},
		{
			id: "3",
			name: "Startup Network",
			description: "Connect with fellow entrepreneurs",
			memberCount: 67,
			subscription: "free",
			image: null,
		},
		{
			id: "4",
			name: "Tech Innovators",
			description: "For passionate tech builders",
			memberCount: 42,
			subscription: "premium",
			amount: 499,
			image: null,
		},
		{
			id: "5",
			name: "Design Thinkers",
			description: "Share design insights and feedback",
			memberCount: 33,
			subscription: "free",
			image: null,
		},
	];

	const displayCommunities =
		communities.length > 0 ? communities : defaultCommunities;

	return (
		<motion.div
			className="bg-[var(--background-primary)] rounded-lg overflow-hidden shadow-sm"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			<div className="p-4 flex items-center justify-between">
				<h2 className="text-xl font-bold">
					Communities ({displayCommunities.length})
				</h2>
				<Button
					variant="default"
					size="sm"
					className={`bg-${themeColor}-500 text-white hover:bg-${themeColor}-600 border-0`}
				>
					View All
				</Button>
			</div>

			<div
				className="relative px-4 pb-6"
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				<div className="overflow-hidden" ref={emblaRef}>
					<div className="flex gap-4">
						{displayCommunities.map((community) => (
							<motion.div
								key={community.id}
								className="min-w-[300px] flex-none"
								whileHover="hover"
								variants={cardVariants}
							>
								<Card className="h-full  border-none bg-zinc-900">
									<div className="w-full h-40 bg-muted/50 flex items-center justify-center overflow-hidden">
										{community.image ? (
											<img
												src={community.image}
												alt={community.name}
												className="w-full h-full object-cover"
											/>
										) : (
											<div className="w-24 h-24">
												<svg
													viewBox="0 0 100 100"
													fill="none"
													xmlns="http://www.w3.org/2000/svg"
													className="w-full h-full"
												>
													<path
														d="M50 10L90 30V70L50 90L10 70V30L50 10Z"
														stroke="currentColor"
														strokeWidth="4"
														fill="none"
														className="text-muted-foreground"
													/>
													<path
														d="M30 40L50 50L70 40M50 50V75"
														stroke="currentColor"
														strokeWidth="4"
														className="text-muted-foreground"
													/>
												</svg>
											</div>
										)}
									</div>
									<CardContent className="pt-4 pb-2 text-center">
										<h3 className="font-semibold mb-1">{community.name}</h3>
										<p className="text-sm text-muted-foreground">
											{community.description}
										</p>
									</CardContent>
									<CardFooter className="flex justify-between pt-0">
										<span className="text-sm">
											{community.memberCount} members
										</span>
										<span className={`text-${themeColor}-500 text-sm`}>
											{community.subscription === "free"
												? "Free to join"
												: `₹${community.amount} subscription`}
										</span>
									</CardFooter>
								</Card>
							</motion.div>
						))}

						{isLoading &&
							Array(2)
								.fill()
								.map((_, index) => (
									<div
										key={`skeleton-${index}`}
										className="min-w-[300px] flex-none"
									>
										<Card className="h-full">
											<div className="w-full h-40 bg-muted animate-pulse" />
											<CardContent className="pt-4 pb-2">
												<div className="h-5 bg-muted rounded-md w-3/4 mb-2 animate-pulse" />
												<div className="h-4 bg-muted rounded-md w-full animate-pulse" />
											</CardContent>
											<CardFooter className="flex justify-between pt-0">
												<div className="h-4 bg-muted rounded-md w-1/3 animate-pulse" />
												<div className="h-4 bg-muted rounded-md w-1/3 animate-pulse" />
											</CardFooter>
										</Card>
									</div>
								))}
					</div>
				</div>

				<Button
					variant="secondary"
					size="icon"
					className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/10 backdrop-blur-sm shadow-md z-10"
					onClick={scrollPrev}
				>
					<ChevronLeft className={`h-5 w-5 text-${themeColor}-500`} />
					<span className="sr-only">Previous</span>
				</Button>

				<Button
					variant="secondary"
					size="icon"
					className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/10 backdrop-blur-sm shadow-md z-10"
					onClick={scrollNext}
				>
					<ChevronRight className={`h-5 w-5 text-${themeColor}-500`} />
					<span className="sr-only">Next</span>
				</Button>
			</div>
		</motion.div>
	);
}
