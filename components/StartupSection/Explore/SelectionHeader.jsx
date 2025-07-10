"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export default function SelectionHeader({
	type,
	selectedCount,
	onSelectAll,
	onAddToList,
	allSelected,
}) {
	return (
		<div className="flex justify-between items-center mb-4">
			<div className="flex items-center gap-2">
				<Checkbox
					checked={allSelected}
					onCheckedChange={onSelectAll}
					className={
						allSelected
							? type === "investor"
								? "border-lime-500 data-[state=checked]:bg-lime-500"
								: "border-orange-500 data-[state=checked]:bg-orange-500"
							: ""
					}
				/>
				<span>Select All {type === "vc" ? "VCs" : `Investors`}</span>
			</div>

			<div className="flex items-center gap-4">
				<span>
					{selectedCount} {type === "vc" ? "VCs" : `Investors`} selected
				</span>

				<Button
					onClick={onAddToList}
					disabled={selectedCount === 0}
					className={`cursor-pointer ${
						type === "investor"
							? "bg-lime-500 hover:bg-lime-600 text-black"
							: "bg-orange-500 hover:bg-orange-600"
					}`}
				>
					Add to List
				</Button>
			</div>
		</div>
	);
}
