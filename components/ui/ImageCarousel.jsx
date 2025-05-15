"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function ImageCarousel({
	images,
	onImageClick,
	pageTheme = "startup",
	autoplayInterval = 5000,
	autoplayEnabled = true,
}) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	// Set up autoplay plugin with options
	const autoplayOptions = Autoplay({
		delay: autoplayInterval,
		stopOnInteraction: false,
		stopOnMouseEnter: true,
		rootNode: (emblaRoot) => emblaRoot.parentElement,
	});

	// Initialize Embla with autoplay
	const [emblaRef, emblaApi] = useEmblaCarousel(
		{ loop: true, dragFree: false },
		[autoplayOptions]
	);

	const [selectedIndex, setSelectedIndex] = useState(0);
	const [scrollSnaps, setScrollSnaps] = useState([]);
	const [prevIndex, setPrevIndex] = useState(0);
	const [slideDirection, setSlideDirection] = useState(0); // -1 for left, 1 for right

	// Navigation callbacks
	const scrollPrev = useCallback(() => {
		if (emblaApi) emblaApi.scrollPrev();
	}, [emblaApi]);

	const scrollNext = useCallback(() => {
		if (emblaApi) emblaApi.scrollNext();
	}, [emblaApi]);

	const scrollTo = useCallback(
		(index) => {
			if (emblaApi) emblaApi.scrollTo(index);
		},
		[emblaApi]
	);

	// Update state on slide change
	const onSelect = useCallback(() => {
		if (!emblaApi) return;

		const newIndex = emblaApi.selectedScrollSnap();

		// Determine slide direction
		if (newIndex !== selectedIndex) {
			// Handle loop case
			if (newIndex === 0 && selectedIndex === scrollSnaps.length - 1) {
				setSlideDirection(1); // Moving right at the end of carousel
			} else if (newIndex === scrollSnaps.length - 1 && selectedIndex === 0) {
				setSlideDirection(-1); // Moving left at the beginning of carousel
			} else {
				setSlideDirection(newIndex > selectedIndex ? 1 : -1);
			}

			setPrevIndex(selectedIndex);
			setSelectedIndex(newIndex);
		}
	}, [emblaApi, selectedIndex, scrollSnaps.length]);

	// Initialize and control autoplay
	useEffect(() => {
		if (!emblaApi) return;

		// Toggle autoplay based on prop
		const autoplay = emblaApi.plugins().autoplay;
		if (autoplay) {
			autoplayEnabled ? autoplay.play() : autoplay.stop();
		}

		// Set up initial state and event listeners
		setScrollSnaps(emblaApi.scrollSnapList());
		emblaApi.on("select", onSelect);
		emblaApi.on("reInit", onSelect);

		return () => {
			emblaApi.off("select", onSelect);
			emblaApi.off("reInit", onSelect);
		};
	}, [emblaApi, onSelect, autoplayEnabled]);

	return (
		<div className="relative group">
			{/* Carousel container */}
			<div className="overflow-hidden rounded-lg" ref={emblaRef}>
				<div className="flex h-[400px] md:h-[500px]">
					{images.map((image, index) => (
						<div key={index} className="flex-none min-w-full relative">
							<AnimatePresence initial={false} mode="wait">
								{index === selectedIndex && (
									<motion.img
										key={image}
										src={image || "/placeholder.svg"}
										alt={`Slide ${index + 1}`}
										className="w-full h-full object-cover cursor-pointer absolute inset-0"
										onClick={() => onImageClick?.(index)}
										initial={{
											opacity: 0,
											x: slideDirection * 20,
										}}
										animate={{
											opacity: 1,
											x: 0,
										}}
										exit={{
											opacity: 0,
											x: -slideDirection * 20,
										}}
										transition={{ duration: 0.4 }}
									/>
								)}
							</AnimatePresence>
						</div>
					))}
				</div>
			</div>

			{/* Navigation buttons */}
			{images.length > 1 && (
				<>
					<Button
						variant="ghost"
						size="icon"
						className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
						onClick={scrollPrev}
					>
						<ChevronLeft className="h-6 w-6" />
					</Button>

					<Button
						variant="ghost"
						size="icon"
						className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
						onClick={scrollNext}
					>
						<ChevronRight className="h-6 w-6" />
					</Button>
				</>
			)}

			{/* Indicator dots */}
			{scrollSnaps.length > 1 && (
				<div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 px-3 py-1.5 bg-black/40 rounded-full">
					{scrollSnaps.map((_, index) => (
						<motion.button
							key={index}
							className={`h-2 rounded-full transition-all ${
								index === selectedIndex
									? `bg-${themeColor}-500 w-6`
									: "bg-white/70 w-2"
							}`}
							onClick={() => scrollTo(index)}
							whileHover={{ scale: 1.2 }}
							whileTap={{ scale: 0.9 }}
						/>
					))}
				</div>
			)}
		</div>
	);
}
