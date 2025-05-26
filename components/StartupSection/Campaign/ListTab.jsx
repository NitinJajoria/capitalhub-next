"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from "@/components/ui/dialog";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { CreateListPopup } from "@/components/StartupSection/Campaign/Popup/CreateListPopup.jsx";
import toast from "react-hot-toast";
import { deleteList } from "@/lib/Services/campaignService.js";
import { fadeIn, listRowVariants } from "@/lib/animations.js";
import { ListSkeleton } from "@/components/StartupSection/Campaign/Skeletons/ListSkeleton.jsx";

export function ListTab({
	lists,
	selectedLists,
	setSelectedLists,
	onProceed,
	loading,
	onRefresh,
}) {
	const [openCreateList, setOpenCreateList] = useState(false);
	const [listToEdit, setListToEdit] = useState(null);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
	const [listToDelete, setListToDelete] = useState(null);
	const user =
		typeof window !== "undefined"
			? JSON.parse(localStorage.getItem("loggedInUser") || "{}")
			: {};

	const handleListSelection = (listId) => {
		if (selectedLists.includes(listId)) {
			setSelectedLists(selectedLists.filter((id) => id !== listId));
		} else {
			setSelectedLists([...selectedLists, listId]);
		}
	};

	const handleSelectAll = (checked) => {
		if (checked) {
			setSelectedLists(lists.map((list) => list._id));
		} else {
			setSelectedLists([]);
		}
	};

	const handleOpenCreateList = () => {
		setListToEdit(null);
		setOpenCreateList(true);
	};

	const handleEditList = (list) => {
		setListToEdit(list);
		setOpenCreateList(true);
	};

	const handleDeleteConfirmation = (list) => {
		setListToDelete(list);
		setShowDeleteConfirm(true);
	};

	const handleDeleteList = async () => {
		if (!listToDelete) return;

		try {
			const response = await deleteList(listToDelete._id);
			if (response.status === 200) {
				toast.success("List deleted successfully");
				onRefresh();
			} else {
				toast.error("Failed to delete list");
			}
		} catch (error) {
			console.error("Error deleting list:", error);
			toast.error("An error occurred while deleting the list");
		} finally {
			setShowDeleteConfirm(false);
			setListToDelete(null);
		}
	};

	const handleViewList = (listId) => {
		window.location.href = `/campaign/list/${listId}`;
	};

	return (
		<motion.div
			className="space-y-6"
			variants={fadeIn}
			initial="hidden"
			animate="visible"
		>
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<Checkbox
						id="selectAll"
						checked={selectedLists.length === lists.length && lists.length > 0}
						onCheckedChange={handleSelectAll}
						disabled={loading}
					/>
					<label htmlFor="selectAll" className="text-sm font-medium">
						Select All
					</label>
				</div>

				<div className="flex space-x-3">
					{selectedLists.length > 0 && (
						<Button
							onClick={onProceed}
							disabled={loading}
							className="h-[40px] text-base cursor-pointer rounded-full bg-orange-500 hover:bg-orange-600 shadow- hover:shadow-lg shadow-orange-500/50"
						>
							Proceed with Selected ({selectedLists.length})
						</Button>
					)}

					<Button
						onClick={handleOpenCreateList}
						disabled={loading}
						className="h-[40px] text-base cursor-pointer rounded-full bg-orange-500 hover:bg-orange-600 shadow-md hover:shadow-lg shadow-orange-500/50"
					>
						Create New List
					</Button>
				</div>
			</div>

			<div className="rounded-md border-none bg-card">
				<Table>
					<TableHeader>
						<TableRow className="border-b border-white/20">
							<TableHead className="w-12">Select</TableHead>
							<TableHead>List Name</TableHead>
							<TableHead>Investors</TableHead>
							<TableHead>VCs</TableHead>
							<TableHead>Created By</TableHead>
							<TableHead>Sharing</TableHead>
							<TableHead className="text-right">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{loading ? (
							<ListSkeleton rowCount={3} />
						) : lists.length === 0 ? (
							<TableRow>
								<TableCell colSpan={7} className="h-24 text-center">
									No lists found. Create your first list!
								</TableCell>
							</TableRow>
						) : (
							<AnimatePresence>
								{lists.map((list) => (
									<motion.tr
										key={list._id}
										className="border-b border-white/20 transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
										variants={listRowVariants}
										initial="hidden"
										animate="visible"
										exit="exit"
										layout
									>
										<TableCell>
											<Checkbox
												checked={selectedLists.includes(list._id)}
												onCheckedChange={() => handleListSelection(list._id)}
											/>
										</TableCell>
										<TableCell className="font-medium">{list.name}</TableCell>
										<TableCell>{list.investors?.length || 0}</TableCell>
										<TableCell>{list.vcs?.length || 0}</TableCell>
										<TableCell>
											{list.createdBy?._id === user?._id
												? "You"
												: `${list.createdBy?.firstName || ""} ${
														list.createdBy?.lastName || ""
												  }`}
										</TableCell>
										<TableCell>-</TableCell>
										<TableCell className="text-right">
											<div className="flex justify-end space-x-2">
												<Button
													variant="ghost"
													size="icon"
													onClick={() => handleViewList(list._id)}
													className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 hover:text-blue-600"
												>
													<Eye className="h-4 w-4" />
												</Button>

												{list.createdBy?._id === user?._id && (
													<>
														<Button
															variant="ghost"
															size="icon"
															onClick={() => handleEditList(list)}
															className="h-8 w-8 rounded-full bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 hover:text-amber-600"
														>
															<Pencil className="h-4 w-4" />
														</Button>
														<Button
															variant="ghost"
															size="icon"
															onClick={() => handleDeleteConfirmation(list)}
															className="h-8 w-8 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-600"
														>
															<Trash2 className="h-4 w-4" />
														</Button>
													</>
												)}
											</div>
										</TableCell>
									</motion.tr>
								))}
							</AnimatePresence>
						)}
					</TableBody>
				</Table>
			</div>

			<CreateListPopup
				open={openCreateList}
				onOpenChange={setOpenCreateList}
				listToEdit={listToEdit}
				onSuccess={onRefresh}
			/>

			<Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
				<DialogContent className="bg-[var(--background-primary)] border-none">
					<DialogHeader>
						<DialogTitle>Confirm Delete</DialogTitle>
						<DialogDescription>
							Are you sure you want to delete the list "{listToDelete?.name}"?{" "}
							<br />
							This action cannot be undone.
						</DialogDescription>
					</DialogHeader>
					<DialogFooter>
						<Button
							variant="outline"
							onClick={() => setShowDeleteConfirm(false)}
							className="border-white/20 hover:bg-[var(--background-tertiary)] cursor-pointer"
						>
							Cancel
						</Button>
						<Button
							variant="destructive"
							onClick={handleDeleteList}
							className="border-white/20 hover:bg-red-600 cursor-pointer"
						>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</motion.div>
	);
}
