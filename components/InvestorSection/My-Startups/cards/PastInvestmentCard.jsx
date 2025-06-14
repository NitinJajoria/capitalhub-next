"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { useRandomColor } from "@/hooks/useRandomColor.js";

export default function PastInvestmentCard({ investment }) {
	const backgroundColor = useRandomColor();

	return (
		<motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
			<Card
				className="flex flex-col overflow-hidden border-white/20"
				style={{ backgroundColor }}
			>
				<div className="p-4">
					<div className="flex items-center gap-3 mb-2">
						<div className="w-12 h-12 rounded-lg overflow-hidden bg-white/20 flex-shrink-0">
							{investment.logo ? (
								<Image
									src={investment.logo || "/placeholder.svg"}
									alt={investment.name}
									width={40}
									height={40}
									className="object-cover w-full h-full"
								/>
							) : (
								<div className="w-full h-full flex items-center justify-center bg-white/20">
									<span className="font-bold text-white">
										{investment.name?.charAt(0) || "S"}
									</span>
								</div>
							)}
						</div>
						<h3 className="font-bold truncate flex-1 text-white">
							{investment.name}
						</h3>
					</div>

					<p className="text-sm text-white/90 line-clamp-2 text-wrap">
						{investment.description}
					</p>
				</div>
			</Card>
		</motion.div>
	);
}
