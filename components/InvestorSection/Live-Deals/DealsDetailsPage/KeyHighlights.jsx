"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, Globe } from "lucide-react";

const iconMap = {
	"trending-up": TrendingUp,
	users: Users,
	"dollar-sign": DollarSign,
	globe: Globe,
};

export default function KeyHighlights({ highlights }) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.2 }}
		>
			<h3 className="text-xl font-semibold mb-4">
				Key Highlights
			</h3>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
				{highlights.map((highlight, index) => {
					const IconComponent = iconMap[highlight.icon] || TrendingUp;

					return (
						<motion.div
							key={index}
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ delay: 0.3 + index * 0.1 }}
							whileHover={{ y: -4 }}
						>
							<Card className="p-4 text-center hover:shadow-lg transition-all duration-300 bg-[var(--background-primary)] border-white/20 hover:border-lime-300">
								<div className="flex items-center justify-center mb-3">
									<div className="p-2 bg-lime-100 rounded-full">
										<IconComponent className="w-5 h-5 text-lime-600" />
									</div>
								</div>
								<div className="text-2xl font-bold text-lime-600 mb-1">
									{highlight.value}
								</div>
								<div className="text-sm">{highlight.key}</div>
							</Card>
						</motion.div>
					);
				})}
			</div>
		</motion.div>
	);
}
