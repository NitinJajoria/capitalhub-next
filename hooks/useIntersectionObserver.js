"use client";

import { useEffect, useState } from "react";

export function useIntersectionObserver(ref, options = {}) {
	const [isIntersecting, setIsIntersecting] = useState(false);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				setIsIntersecting(entry.isIntersecting);
			},
			{
				threshold: 0.1,
				rootMargin: "0px",
				...options,
			}
		);

		observer.observe(element);

		return () => {
			observer.unobserve(element);
		};
	}, [ref, options]);

	return isIntersecting;
}
