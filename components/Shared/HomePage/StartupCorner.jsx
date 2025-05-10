"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import useEmblaCarousel from "embla-carousel-react";
import AutoPlay from "embla-carousel-autoplay";

export default function StartupCorner({
	pageTheme = "startup",
	newsItems = [],
	isLoading = false,
	onLoadMore = () => {},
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
				delay: 5000,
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

	// Default news items when none provided
	const defaultNewsItems = [
		{
			id: "1",
			title: "Do your systems deliver performance or just track it?",
			content:
				"In AI companies, performance is embedded in the system. Models optimise daily. Dashboards update hourly. Everything is measurable, tweakable, and designed to improve.",
			image:
				"https://nis-gs.pix.in/inshorts/images/v1/variants/jpg/m/2025/05_may/7_wed/img_1746614185419_696.jpg",
			author: "TechInsights",
		},
		{
			id: "2",
			title: "Are decisions in your company real-time or review-meeting based?",
			content:
				"AI enables high-frequency decisions without human bottlenecks. From pricing to operations, models surface actions faster than manual reviews. Leaders in AI firms focus on strategy, not approvals.",
			image:
				"https://nis-gs.pix.in/inshorts/images/v1/variants/jpg/m/2025/05_may/7_wed/img_1746615934468_482.jpg",
			author: "Business Weekly",
		},
		{
			id: "3",
			title: "The next frontier of product-led growth",
			content:
				"Product-led companies have grown 2x faster than their sales-led counterparts. Learn how AI is enabling the next wave of self-serve products.",
			image:
				"https://nis-gs.pix.in/inshorts/images/v1/variants/jpg/m/2025/05_may/7_wed/img_1746615720257_1.jpg",
			author: "Growth Insider",
		},
		{
			id: "4",
			title: "Startup funding in 2025: New patterns emerge",
			content:
				"With traditional VC becoming more selective, alternative funding models are gaining traction. Explore the new fundraising landscape.",
			image:
				"https://nis-gs.pix.in/inshorts/images/v1/variants/jpg/m/2025/05_may/7_wed/img_1746614273386_154.jpg",
			author: "Funding Daily",
		},
	];

	const displayItems = newsItems.length > 0 ? newsItems : defaultNewsItems;

	return (
		<motion.div
			className="bg-[var(--background-primary)] rounded-lg overflow-hidden shadow-sm"
			variants={containerVariants}
			initial="hidden"
			animate="visible"
		>
			<div className="p-4 flex items-center justify-between">
				<h2 className="text-xl font-bold">
					Startup Corner ({displayItems.length})
				</h2>
				<Button
					variant="default"
					size="sm"
					className={`bg-${themeColor}-500 text-white hover:bg-${themeColor}-600 border-0`}
					onClick={onLoadMore}
					disabled={isLoading}
				>
					{isLoading ? "Loading..." : "Load More"}
				</Button>
			</div>

			<div
				className="relative px-4 pb-6"
				onMouseEnter={handleMouseEnter}
				onMouseLeave={handleMouseLeave}
			>
				<div className="overflow-hidden" ref={emblaRef}>
					<div className="flex gap-4">
						{displayItems.map((item) => (
							<motion.div
								key={item.id}
								className="w-[320px] h-full shrink-0 flex-none border-none"
								whileHover="hover"
								variants={cardVariants}
							>
								<Card className="h-full border-none bg-zinc-900">
									<CardContent className="p-4 space-y-3">
										<div className="flex items-center text-sm text-muted-foreground mb-1">
											<span>{item.author || "Startup News"}</span>
										</div>

										<h3 className="font-semibold line-clamp-2 h-12">
											{item.title}
										</h3>

										<p className="text-sm text-muted-foreground line-clamp-3 h-16">
											{item.content}
										</p>

										<div className="w-full h-40 bg-muted/30 rounded-lg overflow-hidden">
											{item.image && (
												<img
													src={item.image}
													alt={item.title}
													className="w-full h-full object-cover"
													onError={(e) => {
														e.target.onerror = null;
														e.target.src =
															"/placeholder.svg?height=160&width=300";
													}}
												/>
											)}
										</div>
									</CardContent>
								</Card>
							</motion.div>
						))}

						{isLoading &&
							Array(2)
								.fill()
								.map((_, index) => (
									<div
										key={`skeleton-${index}`}
										className="min-w-[320px] max-w-[600px] flex-none"
									>
										<Card className="h-full">
											<CardContent className="p-4 space-y-3">
												<div className="h-4 bg-muted rounded-md w-1/4 animate-pulse" />
												<div className="h-5 bg-muted rounded-md w-full mb-1 animate-pulse" />
												<div className="h-5 bg-muted rounded-md w-3/4 animate-pulse" />
												<div className="space-y-1">
													<div className="h-4 bg-muted rounded-md w-full animate-pulse" />
													<div className="h-4 bg-muted rounded-md w-full animate-pulse" />
													<div className="h-4 bg-muted rounded-md w-2/3 animate-pulse" />
												</div>
												<div className="w-full h-40 bg-muted rounded-lg animate-pulse" />
											</CardContent>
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
