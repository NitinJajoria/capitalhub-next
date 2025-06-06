"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ActiveStageContent({ image }) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.3 }}
			className="rounded-lg overflow-hidden"
		>
			<Image
				src={image}
				alt="Early Stage Startup"
				width={1000}
				height={1000}
				className="w-full h-full object-cover"
			/>
		</motion.div>
	);
}
