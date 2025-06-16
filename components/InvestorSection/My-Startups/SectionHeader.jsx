"use client";

export default function SectionHeader({
	title,
	className = "",
	actions,
	noDivider = false,
}) {
	return (
		<div className="flex items-center justify-between mb-4">
			<h2 className={`text-xl font-bold relative pb-1 ${className}`}>
				{title}
				{!noDivider && (
					<span
						className={`absolute left-0 bottom-0 w-12 h-0.5 ${
							className || "border-white"
						}`}
					></span>
				)}
			</h2>
			{actions && <div>{actions}</div>}
		</div>
	);
}
