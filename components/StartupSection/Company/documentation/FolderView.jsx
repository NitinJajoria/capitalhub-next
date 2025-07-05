"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import {
	FileText,
	File,
	Download,
	Trash2,
	Eye,
	FileImage,
	FileVideo,
	FileSpreadsheet,
	FileCode,
} from "lucide-react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";

export default function FolderView({
	folderName,
	documents,
	onDeleteDocument,
}) {
	const [previewDocument, setPreviewDocument] = useState(null);
	const [showDeleteDialog, setShowDeleteDialog] = useState(false);
	const [documentToDelete, setDocumentToDelete] = useState(null);

	const handlePreview = (document) => {
		setPreviewDocument(document);
	};

	const handleClosePreview = () => {
		setPreviewDocument(null);
	};

	const handleDownload = (document) => {
		if (document.url || document.file_url) {
			// Create a temporary link to download the file
			const link = document.createElement("a");
			link.href = document.fileUrl;
			link.download = document.fileName || "download";
			link.target = "_blank";
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);

			toast.success("Download started");
		} else {
			toast.error("Download link is not available for this document.");
		}
	};

	const confirmDelete = (document) => {
		setDocumentToDelete(document);
		setShowDeleteDialog(true);
	};

	const handleDelete = () => {
		if (documentToDelete) {
			onDeleteDocument(documentToDelete._id || documentToDelete.id);
			setShowDeleteDialog(false);
			setDocumentToDelete(null);
		}
	};

	// Get the appropriate icon based on file type
	const getFileIcon = (document) => {
		const fileName = document.name || document.file_name || "";
		const extension = fileName.split(".").pop()?.toLowerCase() || "";

		switch (extension) {
			case "pdf":
				return <FileText className="h-8 w-8 text-red-500" />;
			case "jpg":
			case "jpeg":
			case "png":
			case "gif":
				return <FileImage className="h-8 w-8 text-blue-500" />;
			case "mp4":
			case "mov":
			case "avi":
				return <FileVideo className="h-8 w-8 text-purple-500" />;
			case "xlsx":
			case "xls":
			case "csv":
				return <FileSpreadsheet className="h-8 w-8 text-green-500" />;
			case "html":
			case "js":
			case "jsx":
			case "css":
				return <FileCode className="h-8 w-8 text-yellow-500" />;
			default:
				return <File className="h-8 w-8 text-gray-500" />;
		}
	};

	// Format file size
	// const formatFileSize = (size) => {
	// 	if (typeof size === "string") return size;
	// 	if (!size) return "Unknown size";

	// 	const bytes = Number.parseInt(size);
	// 	if (isNaN(bytes)) return size;

	// 	if (bytes === 0) return "0 Bytes";
	// 	const k = 1024;
	// 	const sizes = ["Bytes", "KB", "MB", "GB"];
	// 	const i = Math.floor(Math.log(bytes) / Math.log(k));
	// 	return (
	// 		Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
	// 	);
	// };

	// Format date
	// const formatDate = (dateStr) => {
	// 	if (!dateStr) return "Unknown date";
	// 	const date = new Date(dateStr);
	// 	if (isNaN(date.getTime())) return dateStr;

	// 	return date.toLocaleDateString("en-US", {
	// 		year: "numeric",
	// 		month: "short",
	// 		day: "numeric",
	// 	});
	// };

	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">{folderName}</h2>
				<span className="text-sm text-muted-foreground">
					{documents.length} {documents.length === 1 ? "document" : "documents"}
				</span>
			</div>

			{documents.length === 0 ? (
				<div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-white/20 rounded-lg">
					<FileText className="h-10 w-10 text-muted-foreground" />
					<p className="mt-2 text-sm text-muted-foreground">
						No documents in this folder
					</p>
				</div>
			) : (
				<div className="space-y-3">
					<AnimatePresence>
						{documents.map((document) => (
							<motion.div
								key={document._id || document.id}
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, height: 0, overflow: "hidden" }}
								transition={{ duration: 0.2 }}
							>
								<Card className="p-4 border-white/20 bg-[var(--background-tertiary)]">
									<div className="flex items-center justify-between">
										<div className="flex items-center space-x-3">
											{getFileIcon(document)}
											<div>
												<p className="font-medium">{document.fileName}</p>
												<div className="flex items-center space-x-2 text-xs text-muted-foreground">
													{/* Adiditional document details */}
												</div>
											</div>
										</div>
										<div className="flex space-x-2">
											<Button
												size="sm"
												variant="ghost"
												onClick={() => handlePreview(document)}
												className="text-muted-foreground hover:text-foreground cursor-pointer"
											>
												<Eye className="h-4 w-4" />
											</Button>
											<Button
												size="sm"
												variant="ghost"
												onClick={() => handleDownload(document)}
												className="text-muted-foreground hover:text-foreground cursor-pointer"
											>
												<Download className="h-4 w-4" />
											</Button>
											<Button
												size="sm"
												variant="ghost"
												onClick={() => confirmDelete(document)}
												className="text-red-500 hover:text-red-700 hover:bg-red-100 cursor-pointer"
											>
												<Trash2 className="h-4 w-4" />
											</Button>
										</div>
									</div>
								</Card>
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			)}

			{/* Document Preview Dialog */}
			<Dialog open={!!previewDocument} onOpenChange={handleClosePreview}>
				<DialogContent className="max-w-4xl bg-[var(--background-primary)] border-white/20">
					<DialogHeader>
						<DialogTitle>
							{previewDocument?.name || previewDocument?.file_name}
						</DialogTitle>
					</DialogHeader>
					<div className="h-[60vh] bg-muted rounded-md flex items-center justify-center">
						{previewDocument?.url || previewDocument?.file_url ? (
							<iframe
								src={previewDocument.url || previewDocument.file_url}
								className="w-full h-full rounded-md"
								title="Document Preview"
							/>
						) : (
							<div className="text-center">
								{getFileIcon(previewDocument || {})}
								<p className="mt-4">File Preview</p>
								<p className="text-sm text-muted-foreground">
									Preview is not available for this document.
								</p>
							</div>
						)}
					</div>
					<DialogFooter>
						<Button
							variant="outline"
							onClick={handleClosePreview}
							className="border-none bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
						>
							Close
						</Button>
						<Button
							onClick={() => handleDownload(previewDocument)}
							className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
						>
							<Download className="mr-2 h-4 w-4" />
							Download
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			{/* Delete Confirmation Dialog */}
			<Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
				<DialogContent className="max-w-md bg-[var(--background-primary)] border-white/20">
					<DialogHeader>
						<DialogTitle>Delete Document</DialogTitle>
					</DialogHeader>
					<p>
						Are you sure you want to delete "
						{documentToDelete?.name || documentToDelete?.file_name}"? This
						action cannot be undone.
					</p>
					<DialogFooter>
						<Button
							variant="outline"
							onClick={() => setShowDeleteDialog(false)}
							className="border-none bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer mr-4"
						>
							Cancel
						</Button>
						<Button
							variant="destructive"
							onClick={handleDelete}
							className="bg-red-600 hover:bg-red-700 text-white cursor-pointer"
						>
							Delete
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	);
}
