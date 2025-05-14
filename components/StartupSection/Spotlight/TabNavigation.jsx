"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function TabNavigation({ activeTab, setActiveTab }) {
	const tabs = [
		{ id: "idea", label: "Idea Stage" },
		{ id: "early", label: "Early Stage" },
		{ id: "growth", label: "Growth Stage" },
	];

	return (
		<div className="flex justify-center space-x-4">
			{tabs.map((tab) => (
				<motion.button
					key={tab.id}
					onClick={() => setActiveTab(tab.id)}
					className={cn(
						"px-6 py-2 rounded-full text-sm md:text-base font-medium transition-all",
						activeTab === tab.id
							? "bg-gradient-to-r from-orange-600 to-orange-500 text-white"
							: "bg-gray-800 text-gray-300 hover:bg-gray-700"
					)}
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
				>
					{tab.label}
				</motion.button>
			))}
		</div>
	);
}
