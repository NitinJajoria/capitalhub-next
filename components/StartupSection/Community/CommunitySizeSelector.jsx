"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const communitySizes = ["Less than 100k", "100k-200k", "200k-500k", "500k+"];

export default function CommunitySizeSelector({ selectedSize, onSizeChange }) {
	const { currentSection, highlightColor } = useCurrentSection();
	return (
		<div className="grid grid-cols-2 gap-3">
			{communitySizes.map((size) => (
				<motion.div
					key={size}
					whileTap={{ scale: 0.97 }}
					onClick={() => onSizeChange(size)}
					className={`
            relative rounded-lg border-2 p-4 cursor-pointer flex items-center bg-[var(--background-primary)]
            ${
							selectedSize === size
								? ` hover:border-${highlightColor}-500`
								: `border-white/20 hover:border-${highlightColor}-500/50`
						}
          `}
				>
					<div className="flex-1">
						<p className="font-medium">{size}</p>
					</div>
					{selectedSize === size && (
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							className="h-5 w-5 rounded-full bg-primary flex items-center justify-center"
						>
							<Check className={`h-3 w-3 text-${highlightColor}-500`} />
						</motion.div>
					)}
				</motion.div>
			))}
		</div>
	);
}
