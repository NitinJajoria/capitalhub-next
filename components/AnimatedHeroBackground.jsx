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

// Third version
// "use client";

// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// const initialBlobs = [
// 	{ color: "#00ff9d", x: "-30%", y: "-10%" },
// 	{ color: "#ff6b00", x: "40%", y: "-20%" },
// 	{ color: "#009dff", x: "10%", y: "30%" },
// 	{ color: "#ffe600", x: "-20%", y: "40%" },
// ];

// export default function AnimatedHeroBackground() {
// 	const [blobs, setBlobs] = useState(initialBlobs);

// 	const randomizePositions = () => {
// 		const newBlobs = blobs.map((blob) => ({
// 			...blob,
// 			x: `${Math.random() * 100 - 50}%`, // Random x position between -50% and 50%
// 			y: `${Math.random() * 100 - 50}%`, // Random y position between -50% and 50%
// 		}));
// 		setBlobs(newBlobs);
// 	};

// 	useEffect(() => {
// 		const interval = setInterval(randomizePositions, 3000); // Change positions every 3 seconds
// 		return () => clearInterval(interval); // Cleanup on unmount
// 	}, [blobs]);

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

// fourth version
// "use client";

// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// const blobs = [
// 	{
// 		color: "#00ff9d",
// 		initialX: "-30%",
// 		initialY: "-10%",
// 		targetX: "20%",
// 		targetY: "10%",
// 	},
// 	{
// 		color: "#ff6b00",
// 		initialX: "40%",
// 		initialY: "-20%",
// 		targetX: "-10%",
// 		targetY: "30%",
// 	},
// 	{
// 		color: "#009dff",
// 		initialX: "10%",
// 		initialY: "30%",
// 		targetX: "30%",
// 		targetY: "-10%",
// 	},
// 	{
// 		color: "#ffe600",
// 		initialX: "-20%",
// 		initialY: "40%",
// 		targetX: "0%",
// 		targetY: "20%",
// 	},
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
// 						top: blob.initialY,
// 						left: blob.initialX,
// 						filter: "blur(100px)",
// 						opacity: 0.3,
// 					}}
// 					animate={{
// 						x: [blob.initialX, blob.targetX, blob.initialX],
// 						y: [blob.initialY, blob.targetY, blob.initialY],
// 					}}
// 					transition={{
// 						duration: 10 + i * 2, // Adjust duration for each blob
// 						repeat: Infinity,
// 						ease: "easeInOut",
// 					}}
// 				/>
// 			))}
// 		</div>
// 	);
// }

// fifth version
// "use client";

// import { motion } from "framer-motion";

// const blobs = [
// 	{
// 		color: "#00ff9d",
// 		positions: [
// 			{ x: "-30%", y: "-10%" },
// 			{ x: "20%", y: "10%" },
// 			{ x: "10%", y: "30%" },
// 			{ x: "-20%", y: "40%" },
// 		],
// 	},
// 	{
// 		color: "#ff6b00",
// 		positions: [
// 			{ x: "40%", y: "-20%" },
// 			{ x: "-10%", y: "30%" },
// 			{ x: "30%", y: "10%" },
// 			{ x: "0%", y: "20%" },
// 		],
// 	},
// 	{
// 		color: "#009dff",
// 		positions: [
// 			{ x: "10%", y: "30%" },
// 			{ x: "30%", y: "-10%" },
// 			{ x: "-10%", y: "20%" },
// 			{ x: "20%", y: "40%" },
// 		],
// 	},
// 	{
// 		color: "#ffe600",
// 		positions: [
// 			{ x: "-20%", y: "40%" },
// 			{ x: "0%", y: "20%" },
// 			{ x: "10%", y: "-10%" },
// 			{ x: "-30%", y: "10%" },
// 		],
// 	},
// ];

// const blobs = [
// 	{
// 		color: "#00ff9d",
// 		positions: [
// 			{ x: "0%", y: "0%" },
// 			{ x: "25%", y: "25%" },
// 			{ x: "50%", y: "50%" },
// 			{ x: "75%", y: "75%" },
// 		],
// 	},
// 	{
// 		color: "#ff6b00",
// 		positions: [
// 			{ x: "100%", y: "0%" },
// 			{ x: "75%", y: "25%" },
// 			{ x: "50%", y: "50%" },
// 			{ x: "25%", y: "75%" },
// 		],
// 	},
// 	{
// 		color: "#009dff",
// 		positions: [
// 			{ x: "0%", y: "100%" },
// 			{ x: "25%", y: "75%" },
// 			{ x: "50%", y: "50%" },
// 			{ x: "75%", y: "25%" },
// 		],
// 	},
// 	{
// 		color: "#ffe600",
// 		positions: [
// 			{ x: "100%", y: "100%" },
// 			{ x: "75%", y: "75%" },
// 			{ x: "50%", y: "50%" },
// 			{ x: "25%", y: "25%" },
// 		],
// 	},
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
// 						filter: "blur(100px)",
// 						opacity: 0.3,
// 					}}
// 					animate={{
// 						x: blob.positions.map((pos) => pos.x),
// 						y: blob.positions.map((pos) => pos.y),
// 					}}
// 					transition={{
// 						duration: 10, // Total duration for one complete cycle
// 						repeat: Infinity,
// 						ease: "easeInOut",
// 					}}
// 				/>
// 			))}
// 		</div>
// 	);
// }

// sixth version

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
			x: `${Math.random() * 140 - 30}%`,
			y: `${Math.random() * 140 - 30}%`,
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
						filter: "blur(100px)",
						opacity: 0.3,
					}}
					animate={{
						x: blob.x,
						y: blob.y,
					}}
					transition={{
						duration: 5, // Shorter duration for smoother transition
						ease: "easeInOut", // Easing function for smoothness
					}}
				/>
			))}
		</div>
	);
}
