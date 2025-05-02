"use client";

import { cn } from "@/lib/utils";

export default function TabButton({ active, type, onClick, children }) {
	const getActiveClass = () => {
		if (active) {
			if (type === "investor") {
				return "text-lime-500";
			}
			return "text-orange-500";
		}
		return "text-white";
	};

	return (
		<button
			onClick={onClick}
			className={cn(
				"px-4 py-2 font-medium transition-colors relative cursor-pointer",
				getActiveClass()
			)}
		>
			{children}
			{active && (
				<span
					className={cn(
						"absolute bottom-0 left-0 w-full h-0.5",
						type === "investor" ? "bg-lime-500" : "bg-orange-500"
					)}
				/>
			)}
		</button>
	);
}
