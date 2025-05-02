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

"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const blobs = [
	{
		color: "#00ff9d",
		initialX: "-30%",
		initialY: "-10%",
		targetX: "20%",
		targetY: "10%",
	},
	{
		color: "#ff6b00",
		initialX: "40%",
		initialY: "-20%",
		targetX: "-10%",
		targetY: "30%",
	},
	{
		color: "#009dff",
		initialX: "10%",
		initialY: "30%",
		targetX: "30%",
		targetY: "-10%",
	},
	{
		color: "#ffe600",
		initialX: "-20%",
		initialY: "40%",
		targetX: "0%",
		targetY: "20%",
	},
];

export default function AnimatedHeroBackground() {
	return (
		<div className="absolute inset-0 overflow-hidden -z-10">
			{blobs.map((blob, i) => (
				<motion.div
					key={i}
					className="absolute w-[60vw] h-[60vw] rounded-full"
					style={{
						background: blob.color,
						top: blob.initialY,
						left: blob.initialX,
						filter: "blur(100px)",
						opacity: 0.3,
					}}
					animate={{
						x: [blob.initialX, blob.targetX, blob.initialX],
						y: [blob.initialY, blob.targetY, blob.initialY],
					}}
					transition={{
						duration: 10 + i * 2, // Adjust duration for each blob
						repeat: Infinity,
						ease: "easeInOut",
					}}
				/>
			))}
		</div>
	);
}
