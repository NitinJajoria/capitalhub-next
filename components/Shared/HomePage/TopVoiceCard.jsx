"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import TopVoice from "@/public/Images/HomeFeed/TopVoice.svg";

export default function TopVoiceCard({ pageTheme = "startup" }) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	return (
		<motion.div
			className="rounded-lg overflow-hidden"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3, delay: 0.1 }}
		>
			<div className="p-4 bg-[var(--background-primary)]">
				<div className="flex items-center gap-2 mb-3">
					<h2 className="text-lg font-bold">Top Voice</h2>
					<Shield className={`h-5 w-5 text-${themeColor}-500`} />
				</div>

				<p className="text-sm mb-2">
					You have made 18 posts this month. Congratulation, You are a Top Voice
					Now.
				</p>

				<div className="mt-4 mb-2">
					<div className="flex justify-between text-sm mb-1">
						<span>Post 0</span>
						<span>Post 10</span>
					</div>
					<div className="w-full h-2 bg-muted rounded-full overflow-hidden">
						<div
							className={`h-full bg-gradient-to-r from-${themeColor}-400 to-${themeColor}-500`}
							style={{ width: "100%" }}
						></div>
					</div>
				</div>

				<p className="text-sm text-center font-medium mt-4">
					You have achieved Top Voice status!
				</p>
			</div>

			<div className="p-4 bg-[var(--background-tertiary)]">
				<div className="mt-4 space-y-3">
					{[1, 2, 3, 4, 5].map((i) => (
						<div
							key={i}
							className="flex items-center gap-2 p-3 bg-zinc-900 rounded-md"
						>
							<Image src={TopVoice} alt="TopVoice" width={45} height={45} />
							<p className="text-sm">
								{i === 1
									? "Achieve Top Voice Status"
									: i === 2
									? "The Road to Top Voice Status"
									: i === 3
									? "Top Voice Challenge"
									: i === 4
									? "Achieve Top Voice Status"
									: "The Road to Top Voice Status"}
							</p>
						</div>
					))}
				</div>

				<div className="mt-6">
					<Button
						className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 text-white`}
					>
						Know More
					</Button>
				</div>
			</div>
		</motion.div>
	);
}
