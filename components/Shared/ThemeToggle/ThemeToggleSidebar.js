"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/Shared/ThemeProvider/ThemeProvider";
import { motion } from "framer-motion";

export function ThemeToggleSidebar() {
	const { theme, setTheme } = useTheme();

	return (
		<div className="flex items-center justify-center gap-4 w-full px-4 py-2">
			<span className="text-sm">{theme === "dark" ? "Dark" : "Light"}</span>

			<motion.button
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.9 }}
				onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
				className="flex items-center justify-center w-8 h-8 rounded-full bg-black/20 dark:bg-white/10 backdrop-blur-xs"
				aria-label="Toggle theme"
			>
				{theme === "dark" ? (
					<Sun size={16} className="text-white" />
				) : (
					<Moon size={16} className="text-white" />
				)}
			</motion.button>
		</div>
	);
}
