"use client";

import { motion } from "framer-motion";

const FloatingCircles = () => {
	const floatingCircles = [
		{ size: 40, top: "10%", left: "15%", delay: 0 },
		{ size: 30, top: "20%", left: "80%", delay: 1.5 },
		{ size: 50, top: "60%", left: "20%", delay: 0.8 },
		{ size: 25, top: "70%", left: "75%", delay: 2 },
	];

	return (
		<>
			{floatingCircles.map((circle, index) => (
				<motion.div
					key={index}
					className="absolute rounded-full bg-orange-400 dark:bg-orange-500 opacity-20"
					style={{
						width: circle.size,
						height: circle.size,
						top: circle.top,
						left: circle.left,
					}}
					animate={{
						y: [0, -20, 0],
						x: [0, 10, 0],
					}}
					transition={{
						duration: 5,
						delay: circle.delay,
						repeat: Number.POSITIVE_INFINITY,
						repeatType: "reverse",
					}}
				/>
			))}
		</>
	);
};

export default FloatingCircles;
