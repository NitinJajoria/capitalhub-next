"use client";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

export default function PageHeader() {
	return (
		<motion.div
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			className="mb-8"
		>
			<div className="flex items-center gap-3 mb-2">
				<Building2 className="w-8 h-8 text-lime-500" />
				<h1 className="text-3xl font-bold">My Startups</h1>
			</div>
			<p className="text-gray-400">
				Manage your investments, interests, and track your portfolio performance
			</p>
		</motion.div>
	);
}
