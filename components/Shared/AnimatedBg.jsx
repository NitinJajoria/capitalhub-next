// "use client";

// import { motion } from "framer-motion";

// const blobs = [
// 	{ color: "#00ff9d", x: "-30%", y: "-10%" },
// 	{ color: "#ff6b00", x: "40%", y: "-20%" },
// 	{ color: "#009dff", x: "10%", y: "30%" },
// 	{ color: "#ffe600", x: "-20%", y: "40%" },
// ];

// export default function AnimatedHeroBackground() {
// 	return (
// 		<div className="absolute inset-0 overflow-hidden -z-10">
// 			{blobs.map((blob, i) => (
// 				<motion.div
// 					key={i}
// 					className="absolute w-[60vw] h-[60vw] rounded-full"
// 					style={{
// 						background: blob.color,
// 						top: blob.y,
// 						left: blob.x,
// 						filter: "blur(100px)",
// 						opacity: 0.3,
// 					}}
// 					animate={{
// 						x: [0, 20, -20, 0],
// 						y: [0, -20, 20, 0],
// 					}}
// 					transition={{
// 						duration: 20 + i * 5,
// 						repeat: Infinity,
// 						ease: "easeInOut",
// 					}}
// 				/>
// 			))}
// 		</div>
// 	);
// }

// Second version
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const initialBlobs = [
	{ color: "#00ff9d", x: "-30%", y: "-10%" },
	{ color: "#ff6b00", x: "40%", y: "-20%" },
	{ color: "#009dff", x: "10%", y: "30%" },
	{ color: "#ffe600", x: "-20%", y: "40%" },
];

export default function AnimatedHeroBackground() {
	const [blobs, setBlobs] = useState(initialBlobs);

	const randomizePositions = () => {
		const newBlobs = blobs.map((blob) => ({
			...blob,
			x: `${Math.random() * 100 - 50}%`, // Random x position between -50% and 50%
			y: `${Math.random() * 100 - 50}%`, // Random y position between -50% and 50%
		}));
		setBlobs(newBlobs);
	};

	useEffect(() => {
		const interval = setInterval(randomizePositions, 3000); // Change positions every 3 seconds
		return () => clearInterval(interval); // Cleanup on unmount
	}, [blobs]);

	return (
		<div className="absolute inset-0 overflow-hidden -z-10">
			{blobs.map((blob, i) => (
				<motion.div
					key={i}
					className="absolute w-[60vw] h-[60vw] rounded-full"
					style={{
						background: blob.color,
						top: blob.y,
						left: blob.x,
						filter: "blur(100px)",
						opacity: 0.3,
					}}
					animate={{
						x: [0, 20, -20, 0],
						y: [0, -20, 20, 0],
					}}
					transition={{
						duration: 20 + i * 5,
						repeat: Infinity,
						ease: "easeInOut",
					}}
				/>
			))}
		</div>
	);
}
