"use client";

import { motion } from "framer-motion";

export default function FeatureCard({ icon, title, description, index = 0 }) {
	return (
		<motion.div
			className="bg-[#111111] rounded-xl p-4"
			initial={{ opacity: 0, y: 15 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.5, delay: index * 0.1 }}
		>
			<div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center mb-4">
				{icon}
			</div>
			<h4 className="font-bold mb-2">{title}</h4>
			<p className="text-sm text-gray-400">{description}</p>
		</motion.div>
	);
}
