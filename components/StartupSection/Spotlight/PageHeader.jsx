"use client";

import { motion } from "framer-motion";

export default function PageHeader() {
	return (
		<motion.div
			className="text-center mb-8"
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<h1 className="text-4xl md:text-5xl font-bold mb-4">
				Startups <span className="text-transparent bg-clip-text bg-linear-to-b from-green-500 to-white">Showcase</span>
			</h1>
			<p className="text-lg text-gray-300">
				Submit your ideas by 15th May 2025
			</p>
		</motion.div>
	);
}
