"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CelebrationAnimation({
	title,
	subtitle,
	duration = 3000,
	onComplete,
}) {
	const [show, setShow] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => {
			setShow(false);
			onComplete?.();
		}, duration);

		return () => clearTimeout(timer);
	}, [duration, onComplete]);

	if (!show) return null;

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
		>
			<motion.div
				initial={{ scale: 0.5, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ type: "spring", duration: 0.5 }}
				className="bg-[var(--background-primary)] rounded-lg p-8 text-center max-w-lg mx-4"
			>
				<motion.div
					animate={{ rotate: [0, 10, -10, 0] }}
					transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1 }}
					className="text-6xl mb-4"
				>
					🎉
				</motion.div>
				<h2 className="text-2xl font-bold mb-2">{title}</h2>
				{subtitle && <p className="text-muted-foreground">{subtitle}</p>}
			</motion.div>
		</motion.div>
	);
}
