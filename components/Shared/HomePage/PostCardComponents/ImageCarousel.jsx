// "use client";

// import { useState, useRef, useEffect } from "react";
// import { motion } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";
// import useSwipe from "./useSwipe";

// export default function ImageCarousel({
// 	images,
// 	onImageClick,
// 	pageTheme = "startup",
// }) {
// 	const [currentIndex, setCurrentIndex] = useState(0);
// 	const [isDragging, setIsDragging] = useState(false);
// 	const containerRef = useRef(null);
// 	const themeColor = pageTheme === "startup" ? "orange" : "lime";

// 	// Handle navigation
// 	const goToSlide = (index) => {
// 		if (containerRef.current) {
// 			const newIndex = Math.max(0, Math.min(index, images.length - 1));
// 			setCurrentIndex(newIndex);

// 			const scrollPosition = newIndex * containerRef.current.offsetWidth;
// 			containerRef.current.scrollTo({
// 				left: scrollPosition,
// 				behavior: "smooth",
// 			});
// 		}
// 	};

// 	const goToNext = () => goToSlide(currentIndex + 1);
// 	const goToPrev = () => goToSlide(currentIndex - 1);

// 	// Handle scroll events
// 	const handleScroll = () => {
// 		if (containerRef.current && !isDragging) {
// 			const scrollPosition = containerRef.current.scrollLeft;
// 			const itemWidth = containerRef.current.offsetWidth;
// 			const newIndex = Math.round(scrollPosition / itemWidth);

// 			if (newIndex !== currentIndex) {
// 				setCurrentIndex(newIndex);
// 			}
// 		}
// 	};

// 	// Set up swipe handlers
// 	const { handleTouchStart, handleTouchMove, handleTouchEnd } = useSwipe({
// 		onSwipeLeft: goToNext,
// 		onSwipeRight: goToPrev,
// 		onDragStart: () => setIsDragging(true),
// 		onDragEnd: () => setIsDragging(false),
// 	});

// 	// Update on window resize
// 	useEffect(() => {
// 		const handleResize = () => {
// 			if (containerRef.current) {
// 				goToSlide(currentIndex);
// 			}
// 		};

// 		window.addEventListener("resize", handleResize);
// 		return () => window.removeEventListener("resize", handleResize);
// 	}, [currentIndex]);

// 	return (
// 		<div className="relative group">
// 			<div
// 				ref={containerRef}
// 				className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
// 				onScroll={handleScroll}
// 				onTouchStart={handleTouchStart}
// 				onTouchMove={handleTouchMove}
// 				onTouchEnd={handleTouchEnd}
// 				style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
// 			>
// 				{images.map((image, index) => (
// 					<motion.div
// 						key={index}
// 						className="flex-none w-full snap-center"
// 						initial={{ opacity: 0.8 }}
// 						animate={{ opacity: 1 }}
// 						transition={{ duration: 0.3 }}
// 					>
// 						<img
// 							src={image || "/placeholder.svg"}
// 							alt={`Slide ${index + 1}`}
// 							className="w-full h-[300px] object-cover cursor-pointer rounded-lg"
// 							onClick={() => onImageClick?.(index)}
// 						/>
// 					</motion.div>
// 				))}
// 			</div>

// 			{/* Navigation buttons */}
// 			{images.length > 1 && (
// 				<>
// 					<Button
// 						variant="ghost"
// 						size="icon"
// 						className={cn(
// 							"absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity",
// 							currentIndex === 0 && "hidden"
// 						)}
// 						onClick={goToPrev}
// 					>
// 						<ChevronLeft className="h-5 w-5" />
// 					</Button>

// 					<Button
// 						variant="ghost"
// 						size="icon"
// 						className={cn(
// 							"absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity",
// 							currentIndex === images.length - 1 && "hidden"
// 						)}
// 						onClick={goToNext}
// 					>
// 						<ChevronRight className="h-5 w-5" />
// 					</Button>
// 				</>
// 			)}

// 			{/* Indicator dots */}
// 			{images.length > 1 && (
// 				<div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 px-2 py-1 bg-black/30 rounded-full">
// 					{images.map((_, index) => (
// 						<motion.button
// 							key={index}
// 							className={`w-2 h-2 rounded-full transition-all ${
// 								index === currentIndex
// 									? `bg-${themeColor}-500 w-4`
// 									: "bg-white/70"
// 							}`}
// 							onClick={(e) => {
// 								e.stopPropagation();
// 								goToSlide(index);
// 							}}
// 							whileHover={{ scale: 1.2 }}
// 							whileTap={{ scale: 0.9 }}
// 						/>
// 					))}
// 				</div>
// 			)}
// 		</div>
// 	);
// }

"use client";

import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function EnhancedImageCarousel({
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

	// Navigation callbacks
	const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
	const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
	const scrollTo = useCallback(
		(index) => emblaApi?.scrollTo(index),
		[emblaApi]
	);

	// Update state on slide change
	const onSelect = useCallback(() => {
		if (!emblaApi) return;
		setSelectedIndex(emblaApi.selectedScrollSnap());
	}, [emblaApi]);

	// Initialize and control autoplay
	useEffect(() => {
		if (!emblaApi) return;

		// Toggle autoplay based on prop
		const autoplay = emblaApi.plugins().autoplay;
		if (autoplay) {
			autoplayEnabled ? autoplay.play() : autoplay.stop();
		}

		// Set up initial state and event listeners
		onSelect();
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
				<div className="flex">
					{images.map((image, index) => (
						<div key={index} className="flex-none min-w-full">
							<img
								src={image || "/placeholder.svg"}
								alt={`Slide ${index + 1}`}
								className="w-full h-[300px] object-cover cursor-pointer"
								onClick={() => onImageClick?.(index)}
							/>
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
						className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
						onClick={scrollPrev}
					>
						<ChevronLeft className="h-5 w-5" />
					</Button>

					<Button
						variant="ghost"
						size="icon"
						className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
						onClick={scrollNext}
					>
						<ChevronRight className="h-5 w-5" />
					</Button>
				</>
			)}

			{/* Indicator dots */}
			{scrollSnaps.length > 1 && (
				<div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 px-2 py-1 bg-black/30 rounded-full">
					{scrollSnaps.map((_, index) => (
						<motion.button
							key={index}
							className={`h-2 rounded-full transition-all ${
								index === selectedIndex
									? `bg-${themeColor}-500 w-4`
									: "bg-white/70 w-2"
							}`}
							onClick={(e) => {
								e.stopPropagation();
								scrollTo(index);
							}}
							whileHover={{ scale: 1.2 }}
							whileTap={{ scale: 0.9 }}
						/>
					))}
				</div>
			)}
		</div>
	);
}
