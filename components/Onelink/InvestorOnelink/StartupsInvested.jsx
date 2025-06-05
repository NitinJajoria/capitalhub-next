"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const startups = [
	{
		id: 1,
		name: "NAKAD",
		description:
			"NAKAD is founded by former graduates of IIM Ahmedabad, IIT Bombay and IIT Guwahati who have worked at top tier consulting firms and startups.",
		equity: "10% Equity",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1734422759/TheCapitalHub/startUps/logos/hufhiewmrgb29blp0h8z.webp",
	},
	{
		id: 2,
		name: "BITESPEED",
		description:
			"BiteSpeed lets you convert Shopify store visitors into 20% more sales using WhatsApp. And provide customer support over WhatsApp.",
		equity: "10% Equity",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1734422956/TheCapitalHub/startUps/logos/r6jl9x3ccihsoyuwdws9.webp",
	},
];

export function StartupsInvested() {
	return (
		<div className="p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<h1 className="text-3xl font-bold text-white mb-8">
					Startups Invested
				</h1>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
					{startups.map((startup, index) => (
						<motion.div
							key={startup.id}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							whileHover={{ scale: 1.02 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
						>
							<Card className="bg-[var(--background-primary)] border-none overflow-hidden hover:[var(--background-tertiary)] transition-colors cursor-pointer">
								<div className="bg-white p-8 flex items-center justify-center h-48">
									<img
										src={startup.logo || "/placeholder.svg"}
										alt={startup.name}
										className="max-w-full max-h-full object-contain"
										onError={(e) => {
											e.target.src = `https://via.placeholder.com/200x120/6B7280/FFFFFF?text=${startup.name}`;
										}}
									/>
								</div>
								<CardContent className="p-6">
									<h3 className="text-xl font-bold text-white mb-3">
										{startup.name}
									</h3>
									<p className="text-gray-300 text-sm mb-4 leading-relaxed">
										{startup.description}
									</p>
									<div className="text-white font-semibold">
										{startup.equity}
									</div>
								</CardContent>
							</Card>
						</motion.div>
					))}
				</div>
			</motion.div>
		</div>
	);
}
