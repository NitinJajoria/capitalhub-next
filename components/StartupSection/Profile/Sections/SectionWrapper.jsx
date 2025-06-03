"use client";

import { useEffect, useRef } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export default function SectionWrapper({
	id,
	children,
	onIntersect,
	threshold = 0.3,
	className = "",
}) {
	const ref = useRef(null);
	const isIntersecting = useIntersectionObserver(ref, { threshold });

	useEffect(() => {
		if (isIntersecting && onIntersect) {
			onIntersect(id);
		}
	}, [isIntersecting, id, onIntersect]);

	return (
		<section ref={ref} id={id} className={className}>
			{children}
		</section>
	);
}
