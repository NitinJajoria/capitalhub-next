"use client";

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { motion } from "framer-motion";

export default function OnelinkProfileTab() {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}
		>
			<Card className="bg-[var(--background-primary)] border-none">
				<CardHeader>
					<CardTitle>Onelink Profile</CardTitle>
					<CardDescription>
						Manage your Onelink profile settings
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="flex items-center justify-center h-40 border-2 border-dashed border-white/20 rounded-lg">
						<p className="text-muted-foreground">
							Need to Implement this Section
						</p>
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
}
