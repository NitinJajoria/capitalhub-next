"use client";

import { useState } from "react";

export default function useSwipe({
	onSwipeLeft,
	onSwipeRight,
	onDragStart,
	onDragEnd,
	threshold = 50,
}) {
	const [touchStart, setTouchStart] = useState(null);
	const [touchEnd, setTouchEnd] = useState(null);

	// The required distance between touchStart and touchEnd to be detected as a swipe
	const minSwipeDistance = threshold;

	const handleTouchStart = (e) => {
		setTouchEnd(null); // Reset touchEnd
		setTouchStart(e.targetTouches[0].clientX);
		onDragStart?.();
	};

	const handleTouchMove = (e) => {
		setTouchEnd(e.targetTouches[0].clientX);
	};

	const handleTouchEnd = () => {
		onDragEnd?.();

		if (!touchStart || !touchEnd) return;

		const distance = touchStart - touchEnd;
		const isLeftSwipe = distance > minSwipeDistance;
		const isRightSwipe = distance < -minSwipeDistance;

		if (isLeftSwipe && onSwipeLeft) {
			onSwipeLeft();
		}

		if (isRightSwipe && onSwipeRight) {
			onSwipeRight();
		}

		// Reset values
		setTouchStart(null);
		setTouchEnd(null);
	};

	return {
		handleTouchStart,
		handleTouchMove,
		handleTouchEnd,
	};
}
