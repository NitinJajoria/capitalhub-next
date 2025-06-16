"use client";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const Switch = ({ checked, onCheckedChange, className = "" }) => {
	const { currentSection, highlightColor } = useCurrentSection();
	return (
		<button
			type="button"
			role="switch"
			aria-checked={checked}
			onClick={() => onCheckedChange(!checked)}
			className={`
        relative inline-flex h-6 w-11 items-center rounded-full border-1 border-white/20 
        transition-colors
        cursor-pointer
        ${
					checked
						? `bg-${highlightColor}-500`
						: "bg-[var(--background-primary)]"
				}
        ${className}
      `}
		>
			<span
				className={`
          inline-block h-4 w-4 transform rounded-full transition-transform
          ${
						checked
							? "translate-x-6 bg-white"
							: "translate-x-1 bg-[var(--background-secondary)]"
					}
        `}
			/>
		</button>
	);
};

export { Switch };
