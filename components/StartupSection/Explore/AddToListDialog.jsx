"use client";

import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function AddToListDialog({
	open,
	onOpenChange,
	type,
	count,
	onAddToList,
}) {
	const [selectedList, setSelectedList] = useState("");

	const handleSave = () => {
		onAddToList(selectedList);
		onOpenChange(false);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[425px] bg-[var(--background-primary)]">
				<DialogHeader>
					<DialogTitle
						className={
							type === "investor" ? "text-lime-500" : "text-orange-500"
						}
					>
						Add {count} {type === "vc" ? "VC" : type}
						{count > 1 ? "s" : ""} to List
					</DialogTitle>
				</DialogHeader>

				<div className="py-4">
					<div className="bg-gray-800 p-3 rounded-md mb-4">
						Selected: {count} {type === "vc" ? "VC" : type}
						{count > 1 ? "s" : ""}
					</div>

					<div className="space-y-2">
						<label className="text-sm text-gray-400">Choose a list:</label>
						<Select onValueChange={setSelectedList} value={selectedList}>
							<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
								<SelectValue placeholder="-- Select a list --" />
							</SelectTrigger>
							<SelectContent className="w-full bg-[var(--background-secondary)]">
								<SelectItem value="watchlist">Watchlist</SelectItem>
								<SelectItem value="favorites">Favorites</SelectItem>
								<SelectItem value="potential">Potential Partners</SelectItem>
								<SelectItem value="contacted">Contacted</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>

				<DialogFooter>
					<Button
						variant="secondary"
						onClick={() => onOpenChange(false)}
						className="cursor-pointer hover:bg-gray-800/50"
					>
						Cancel
					</Button>
					<Button
						onClick={handleSave}
						disabled={!selectedList}
						className={`cursor-pointer ${
							type === "investor"
								? "bg-lime-500 hover:bg-lime-600 text-black"
								: "bg-orange-500 hover:bg-orange-600"
						}`}
					>
						Save
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
