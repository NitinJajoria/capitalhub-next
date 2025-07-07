"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function MilestonesCard({ milestones }) {
	console.log("Milestones data:", milestones);
	const { highlightColor } = useCurrentSection();

	const CircularProgress = ({ progress }) => {
		const circumference = 2 * Math.PI * 20;
		const strokeDasharray = circumference;
		const strokeDashoffset = circumference - (progress / 100) * circumference;

		return (
			<div className="relative w-16 h-16">
				<svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 44 44">
					<circle
						cx="22"
						cy="22"
						r="20"
						stroke="currentColor"
						strokeWidth="3"
						fill="none"
						className="text-gray-600"
					/>
					<circle
						cx="22"
						cy="22"
						r="20"
						stroke="currentColor"
						strokeWidth="3"
						fill="none"
						strokeDasharray={strokeDasharray}
						strokeDashoffset={strokeDashoffset}
						className={`text-${highlightColor}-500 transition-all duration-300`}
						strokeLinecap="round"
					/>
				</svg>
				<div className="absolute inset-0 flex items-center justify-center">
					<span className="text-xs font-semibold">{progress}%</span>
				</div>
			</div>
		);
	};

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<h2 className="text-xl font-semibold">Milestones</h2>
			</CardHeader>
			<CardContent>
				<div className="space-y-6">
					{milestones.map((milestone, index) => (
						<motion.div
							key={milestone.name || index}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.1 }}
							className="bg-[var(--background-secondary)] rounded-lg p-4 space-y-4"
						>
							<div className="flex items-start gap-4">
								<div className="flex items-center justify-center">
									<Image
										src={milestone.image}
										alt={milestone.name}
										width={48}
										height={48}
										className="rounded-full"
									/>
								</div>
								<div className="flex-1">
									<p className="text-sm leading-relaxed text-gray-300">
										{milestone.description}
									</p>
								</div>
								<CircularProgress progress={milestone.completion} />
							</div>

							<div className="flex justify-center">
								<Button
									size="sm"
									className={`w-[120px] bg-${highlightColor}-600 hover:bg-${highlightColor}-700 px-6`}
									asChild
								>
									<Link href="#">{milestone.name}</Link>
								</Button>
							</div>
						</motion.div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
