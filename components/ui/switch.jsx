"use client";

// import * as React from "react";
// import * as SwitchPrimitive from "@radix-ui/react-switch";

// import { cn } from "@/lib/utils";

// function Switch({ className, ...props }) {
// 	return (
// 		<SwitchPrimitive.Root
// 			data-slot="switch"
// 			className={cn(
// 				"peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
// 				className
// 			)}
// 			{...props}
// 		>
// 			<SwitchPrimitive.Thumb
// 				data-slot="switch-thumb"
// 				className={cn(
// 					"bg-[var(--background-secondary)] data-[state=checked]:bg-white dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
// 				)}
// 			/>
// 		</SwitchPrimitive.Root>
// 	);
// }

// export { Switch };

const Switch = ({ checked, onCheckedChange, className = "" }) => {
	return (
		<button
			type="button"
			role="switch"
			aria-checked={checked}
			onClick={() => onCheckedChange(!checked)}
			className={`
        relative inline-flex h-6 w-11 items-center rounded-full border-2 border-transparent 
        transition-colors
        cursor-pointer
        ${checked ? "bg-orange-500" : "bg-gray-800"}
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
