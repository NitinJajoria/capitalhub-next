"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import Image from "next/image";

export default function InvestmentCard({ investment }) {
	return (
		<motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
			<Card className="flex flex-col w-full h-full overflow-hidden bg-[var(--background-primary)] border-white/20 backdrop-blur-sm hover:border-lime-500 transition-colors">
				<div className="p-4">
					<div className="flex items-center gap-3 mb-3">
						<div className="w-12 h-12 rounded-md overflow-hidden bg-[var(--background-secondary)] flex-shrink-0">
							{investment.logo ? (
								<Image
									src={investment.logo || "/placeholder.svg"}
									alt={investment.name}
									width={48}
									height={48}
									className="object-cover w-full h-full"
								/>
							) : (
								<div className="bg-gradient-to-br from-lime-600 to-lime-800 w-full h-full flex items-center justify-center">
									<span className="font-bold text-white">
										{investment.name?.charAt(0) || "S"}
									</span>
								</div>
							)}
						</div>
						<h3 className="font-bold truncate flex-1">{investment.name}</h3>
					</div>

					<div className="mb-3">
						<p className="text-sm text-gray-400 mb-1">
							<span className="text-lime-500 font-medium">
								Company description:
							</span>
						</p>
						<p className="text-sm text-gray-300 line-clamp-3 h-[60px] text-wrap">
							{investment.description}
						</p>
					</div>

					{investment.investedEquity && (
						<div className="mt-auto pt-2 border-t border-white/20">
							<p className="text-xs text-gray-400">
								<span className="text-lime-500">Equity:</span>{" "}
								{investment.investedEquity}%
							</p>
						</div>
					)}
				</div>
			</Card>
		</motion.div>
	);
}
