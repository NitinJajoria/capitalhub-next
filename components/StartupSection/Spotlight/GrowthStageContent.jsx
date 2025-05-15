"use client";

import { motion } from "framer-motion";
import ImageCarousel from "@/components/ui/ImageCarousel.jsx";

export default function GrowthStageContent({ images }) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.3 }}
			className="rounded-lg overflow-hidden"
		>
			<ImageCarousel
				images={images}
				autoplayInterval={4000}
				pageTheme="startup"
			/>
		</motion.div>
	);
}
