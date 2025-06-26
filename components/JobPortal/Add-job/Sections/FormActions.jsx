"use client";

import { Button } from "@/components/ui/button";
import { Save, RotateCcw } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function FormActions({ isSubmitting, onReset }) {
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg p-6">
			<div className="flex flex-col sm:flex-row gap-4 justify-center">
				<Button
					type="button"
					variant="default"
					onClick={onReset}
					disabled={isSubmitting}
					className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
				>
					<RotateCcw className="w-4 h-4 mr-2" />
					Reset Form
				</Button>
				<Button
					type="submit"
					disabled={isSubmitting}
					className={`${highlightBgClass} ${highlightHoverClass} min-w-[200px] cursor-pointer`}
				>
					{isSubmitting ? (
						<>
							<div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2" />
							Creating Job...
						</>
					) : (
						<>
							<Save className="w-4 h-4 mr-2" />
							Create Job Listing
						</>
					)}
				</Button>
			</div>
		</div>
	);
}
