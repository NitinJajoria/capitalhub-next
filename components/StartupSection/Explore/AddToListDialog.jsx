"use client";

import { useState, useEffect } from "react";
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
import { CreateListPopup } from "@/components/StartupSection/Campaign/Popup/CreateListPopup.jsx";

export default function AddToListDialog({
	open,
	onOpenChange,
	type,
	count,
	onAddToList,
	lists = [],
	loading = false,
	onRefresh,
}) {
	const [selectedList, setSelectedList] = useState("");
	const [showCreateList, setShowCreateList] = useState(false);

	// Reset selectedList when dialog opens
	useEffect(() => {
		if (open) setSelectedList("");
	}, [open]);

	const handleSave = () => {
		onAddToList(selectedList);
		onOpenChange(false);
	};

	const handleCreateListSuccess = async () => {
		setShowCreateList(false);
		if (onRefresh) await onRefresh();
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
						<Select
							onValueChange={setSelectedList}
							value={selectedList}
							disabled={loading || lists.length === 0}
						>
							<SelectTrigger className="w-full border-white/20 bg-[var(--background-secondary)]">
								<SelectValue
									placeholder={
										loading
											? "Loading..."
										: "-- Select a list --"
									}
								/>
							</SelectTrigger>
							<SelectContent className="w-full bg-[var(--background-secondary)]">
								{lists.length === 0 && !loading ? (
									<div className="px-4 py-2 text-gray-400">No lists found</div>
								) : (
									lists.map((list) => (
										<SelectItem key={list.list_id} value={list.list_id}>
											{list.list_name}
										</SelectItem>
									))
								)}
							</SelectContent>
						</Select>
						<Button
							type="button"
							variant="outline"
							className="mt-2 w-full border-white/20 hover:bg-[var(--background-tertiary)] cursor-pointer"
							onClick={() => setShowCreateList(true)}
						>
							+ Create New List
						</Button>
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

				<CreateListPopup
					open={showCreateList}
					onOpenChange={setShowCreateList}
					listToEdit={null}
					onSuccess={handleCreateListSuccess}
				/>
			</DialogContent>
		</Dialog>
	);
}
