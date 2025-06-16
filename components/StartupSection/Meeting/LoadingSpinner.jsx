"use client";

import { motion } from "framer-motion";
import { Loader } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

export default function LoadingSpinner() {
	const { currentSection, highlightColor } = useCurrentSection();
	return (
		<div className="min-h-[400px] flex items-center justify-center">
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.5 }}
				className="text-center"
			>
				<Loader
					className={`h-12 w-12 text-${highlightColor}-400 animate-spin mx-auto mb-4`}
				/>
				<p className="text-white text-lg">Loading...</p>
			</motion.div>
		</div>
	);
}
