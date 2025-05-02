"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchBar({ onSearch, showAiSearch, type }) {
	const [inputValue, setInputValue] = useState("");
	const [isFocused, setIsFocused] = useState(false);

	const handleInputChange = (e) => {
		setInputValue(e.target.value);
	};

	const handleSearch = (e) => {
		if (e.key === "Enter") {
			onSearch(inputValue);
		}
	};

	return (
		<div className="w-full">
			<AnimatePresence>
				{showAiSearch && (
					<motion.div
						className="mt-4"
						initial={{ opacity: 0, height: 0, marginTop: 0 }}
						animate={{ opacity: 1, height: "auto", marginTop: 16 }}
						exit={{ opacity: 0, height: 0, marginTop: 0 }}
						transition={{ duration: 0.3, ease: "easeInOut" }}
					>
						<div className="relative">
							<motion.div
								initial={{ scale: 0.8, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{ delay: 0.1, duration: 0.3 }}
								className="absolute left-3 top-1/2 transform -translate-y-1/2"
							>
								<motion.div
									animate={{
										rotate: [0, 15, -15, 0],
										scale: [1, 1.2, 1],
									}}
									transition={{
										duration: 2,
										repeat: Infinity,
										repeatType: "loop",
										repeatDelay: 2,
									}}
								>
									<Sparkles className="h-4 w-4 text-gray-400" />
								</motion.div>
							</motion.div>

							<motion.div
								whileHover={{ scale: 1.01 }}
								whileTap={{ scale: 0.99 }}
							>
								<Input
									type="text"
									placeholder="Ask AI to find what you're looking for..."
									className={`pl-10 w-full border-white/20 ${
										type === "investor"
											? "focus:ring-lime-500 focus:border-lime-500"
											: "focus:ring-orange-500 focus:border-orange-500"
									}`}
									value={inputValue}
									onChange={handleInputChange}
									onKeyPress={handleSearch}
									onFocus={() => setIsFocused(true)}
									onBlur={() => setIsFocused(false)}
								/>
							</motion.div>

							{/* Focus indicator line */}
							<AnimatePresence>
								{isFocused && (
									<motion.div
										className={`h-0.5 rounded-full ${
											type === "investor" ? "bg-lime-500" : "bg-orange-500"
										}`}
										initial={{ width: "0%", opacity: 0 }}
										animate={{ width: "100%", opacity: 1 }}
										exit={{ width: "0%", opacity: 0 }}
										transition={{ duration: 0.3 }}
									/>
								)}
							</AnimatePresence>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
