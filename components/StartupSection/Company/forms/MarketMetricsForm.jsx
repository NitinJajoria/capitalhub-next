"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function MarketMetricsForm({ tam, sam, som, onChange }) {
	const handleChange = (e) => {
		const { name, value } = e.target;
		onChange({ [name]: value });
	};

	return (
		<div className="space-y-6">
			<div className="space-y-2">
				<Label htmlFor="TAM">Total Addressable Market (TAM)</Label>
				<Input
					id="TAM"
					name="TAM"
					value={tam || ""}
					onChange={handleChange}
					placeholder="e.g., $10 Billion"
					className="border-white/20 bg-[var(--background-tertiary)]"
				/>
				<p className="text-sm text-muted-foreground mt-1">
					The total market demand for your product or service
				</p>
			</div>

			<div className="space-y-2">
				<Label htmlFor="SAM">Serviceable Addressable Market (SAM)</Label>
				<Input
					id="SAM"
					name="SAM"
					value={sam || ""}
					onChange={handleChange}
					placeholder="e.g., $5 Billion"
					className="border-white/20 bg-[var(--background-tertiary)]"
				/>
				<p className="text-sm text-muted-foreground mt-1">
					The portion of TAM targeted by your products and services
				</p>
			</div>

			<div className="space-y-2">
				<Label htmlFor="SOM">Serviceable Obtainable Market (SOM)</Label>
				<Input
					id="SOM"
					name="SOM"
					value={som || ""}
					onChange={handleChange}
					placeholder="e.g., $100 Million"
					className="border-white/20 bg-[var(--background-tertiary)]"
				/>
				<p className="text-sm text-muted-foreground mt-1">
					The portion of SAM that you can realistically capture
				</p>
			</div>
		</div>
	);
}
