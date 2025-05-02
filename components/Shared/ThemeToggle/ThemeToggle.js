"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/Shared/ThemeProvider/ThemeProvider";
import { motion } from "framer-motion";

export function ThemeToggle() {
	const { theme, setTheme } = useTheme();

	return (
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
	);
}
