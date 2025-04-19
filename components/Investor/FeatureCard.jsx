"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Zap,
	LineChart,
	Users,
	Play,
	BarChart3,
	Network,
	Users2,
	Building,
	MessageSquare,
} from "lucide-react";

const iconComponents = {
	Zap,
	LineChart,
	Users,
	Play,
	BarChart3,
	Network,
	Users2,
	Building,
	MessageSquare,
};

export function FeatureCard({
	icon,
	title,
	description,
	className = "",
	children,
}) {
	const IconComponent = iconComponents[icon] || Zap;

	// State to track hover status
	const [isHovered, setIsHovered] = useState(false);

	return (
		<motion.div
			className={`p-6 rounded-xl border transition-all duration-300 ${className}`}
			whileHover={{ y: -5 }}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			<div className="w-10 h-10 rounded-full bg-green-900/30 flex items-center justify-center mb-4">
				<IconComponent className="w-5 h-5 text-green-400" />
			</div>
			<h3 className="text-2xl font-semibold mb-2">{title}</h3>
			{/* Conditionally render description and children based on hover state */}
			{isHovered && (
				<div>
					{description && (
						<p className="text-sm text-gray-400">{description}</p>
					)}
					{children}
				</div>
			)}
		</motion.div>
	);
}
