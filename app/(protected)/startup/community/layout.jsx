"use client";

import { motion } from "framer-motion";

export default function CommunityLayout({ children }) {
	return (
		<div className="min-h-[calc(100vh-64px)]">
			<div className="p-8">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
				>
					{children}
				</motion.div>
			</div>
		</div>
	);
}
