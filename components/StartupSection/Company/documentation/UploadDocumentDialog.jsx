"use client";

import { useState, useRef } from "react";
import { useSelector } from "react-redux";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Upload, X, File, Plus, Loader2 } from "lucide-react";

export default function UploadDocumentDialog({
	open,
	onClose,
	preExistingFolders,
	dataRoomFolders,
	currentFolder,
	onUploadComplete,
}) {
	const [selectedFolder, setSelectedFolder] = useState(currentFolder?.id || "");
	const [newFolderName, setNewFolderName] = useState("");
	const [selectedFiles, setSelectedFiles] = useState([]);
	const [uploadProgress, setUploadProgress] = useState(0);
	const [isUploading, setIsUploading] = useState(false);
	const [videoUrl, setVideoUrl] = useState("");
	const [message, setMessage] = useState("");
	const fileInputRef = useRef(null);

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);

	// Combine all folders from both pre-existing and data room
	const getFolderOptions = () => {
		return [...preExistingFolders, ...dataRoomFolders];
	};

	const handleFolderChange = (value) => {
		setSelectedFolder(value);
	};

	const handleFileSelect = (e) => {
		const files = Array.from(e.target.files);

		// Filter out files larger than 20MB
		const validFiles = files.filter((file) => {
			if (file.size > 20 * 1024 * 1024) {
				alert(`File ${file.name} exceeds 20MB. Please select a smaller file.`);
				return false;
			}
			return true;
		});

		setSelectedFiles((prev) => [...prev, ...validFiles]);
	};

	const handleRemoveFile = (index) => {
		setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
	};

	const handleUpload = async () => {
		if (selectedFiles.length === 0) return;

		setIsUploading(true);
		setUploadProgress(0);

		try {
			// Determine target folder
			let targetFolder;

			if (selectedFolder === "new" && newFolderName.trim() !== "") {
				// Create a new folder in the data room
				targetFolder = {
					id: newFolderName.trim(),
					name: newFolderName.trim(),
					icon: "default",
				};
			} else {
				// Find the existing folder
				targetFolder = [...preExistingFolders, ...dataRoomFolders].find(
					(f) => f.id === selectedFolder
				);
			}

			if (!targetFolder) {
				throw new Error("Please select a valid folder");
			}

			// Simulate progress for better UX
			const progressInterval = setInterval(() => {
				setUploadProgress((prev) => {
					if (prev >= 90) {
						clearInterval(progressInterval);
						return prev;
					}
					return prev + 10;
				});
			}, 200);

			// Call the upload completion handler with the actual files
			await onUploadComplete(
				targetFolder,
				selectedFiles,
				selectedFolder === "new"
			);

			// Complete the progress
			setUploadProgress(100);

			// Reset state
			setTimeout(() => {
				setSelectedFiles([]);
				setUploadProgress(0);
				setVideoUrl("");
				setMessage("");
				setNewFolderName("");
				setSelectedFolder("");
			}, 500);
		} catch (error) {
			console.error("Upload failed:", error);
			setUploadProgress(0);
		} finally {
			setIsUploading(false);
		}
	};

	const formatFileSize = (bytes) => {
		if (bytes === 0) return "0 Bytes";
		const k = 1024;
		const sizes = ["Bytes", "KB", "MB", "GB"];
		const i = Math.floor(Math.log(bytes) / Math.log(k));
		return (
			Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
		);
	};

	const isPitchRecordings = selectedFolder === "pitchrecordings";

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md bg-[var(--background-primary)] border-none">
				<DialogHeader>
					<DialogTitle>Upload Document</DialogTitle>
				</DialogHeader>

				<div className="space-y-4 py-2">
					<div className="space-y-2">
						<Label htmlFor="folder">Select Folder</Label>
						<Select value={selectedFolder} onValueChange={handleFolderChange}>
							<SelectTrigger className="w-full bg-[var(--background-tertiary)] border-white/20 cursor-pointer">
								<SelectValue placeholder="Select a folder" />
							</SelectTrigger>
							<SelectContent className="bg-[var(--background-tertiary)] border-white/20">
								{getFolderOptions().map((folder) => (
									<SelectItem
										key={folder.id}
										value={folder.id}
										className="cursor-pointer hover:bg-[var(--background-secondary)]"
									>
										{folder.name}
									</SelectItem>
								))}
								<SelectItem
									value="new"
									className="cursor-pointer hover:bg-[var(--background-secondary)]"
								>
									Create New Folder
								</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{selectedFolder === "new" && (
						<div className="space-y-2">
							<Label htmlFor="newFolder">New Folder Name</Label>
							<Input
								id="newFolder"
								value={newFolderName}
								onChange={(e) => setNewFolderName(e.target.value)}
								placeholder="Enter folder name"
								className="border-white/20 bg-[var(--background-tertiary)] focus:ring-orange-500"
							/>
							<p className="text-xs text-muted-foreground">
								New folders will be created in the Data Room tab
							</p>
						</div>
					)}

					{isPitchRecordings && (
						<>
							<div className="space-y-2">
								<Label htmlFor="videoUrl">Pitch Video URL</Label>
								<Input
									id="videoUrl"
									value={videoUrl}
									onChange={(e) => setVideoUrl(e.target.value)}
									placeholder="https://example.com/video.mp4"
									className="border-white/20 bg-[var(--background-tertiary)] focus:ring-orange-500"
								/>
							</div>

							<div className="space-y-2">
								<Label htmlFor="message">Message</Label>
								<Textarea
									id="message"
									value={message}
									onChange={(e) => setMessage(e.target.value)}
									placeholder="Add a message about this pitch"
									rows={3}
									className="border-white/20 bg-[var(--background-tertiary)] focus-visible:ring-1 focus:ring-orange-500"
								/>
							</div>
						</>
					)}

					<div className="space-y-2">
						<div className="flex justify-between items-center">
							<Label>Selected Files</Label>
							<Button
								type="button"
								variant="ghost"
								size="sm"
								onClick={() => fileInputRef.current?.click()}
								className="text-xs cursor-pointer bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)]"
								disabled={isUploading}
							>
								<Plus className="h-3 w-3 mr-1" />
								Add Files
							</Button>
							<input
								ref={fileInputRef}
								type="file"
								multiple
								className="hidden"
								onChange={handleFileSelect}
								accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.txt"
								disabled={isUploading}
							/>
						</div>

						{selectedFiles.length === 0 ? (
							<div
								className="border-2 border-dashed border-white/20 rounded-md p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors"
								onClick={() => !isUploading && fileInputRef.current?.click()}
							>
								<Upload className="h-8 w-8 text-muted-foreground mb-2" />
								<p className="text-sm text-muted-foreground text-center">
									Drag and drop files here or click to browse
								</p>
								<p className="text-xs text-muted-foreground mt-1">
									Supports PDF, DOC, DOCX, XLS, XLSX, JPG, PNG, TXT (Max 20MB)
								</p>
							</div>
						) : (
							<div className="border border-white/20 rounded-md divide-y">
								{selectedFiles.map((file, index) => (
									<div
										key={index}
										className="flex items-center justify-between p-2"
									>
										<div className="flex items-center space-x-2">
											<File className="h-4 w-4 text-muted-foreground" />
											<div>
												<p className="text-sm font-medium truncate max-w-[180px]">
													{file.name}
												</p>
												<p className="text-xs text-muted-foreground">
													{formatFileSize(file.size)}
												</p>
											</div>
										</div>
										<Button
											type="button"
											variant="ghost"
											size="icon"
											onClick={() => handleRemoveFile(index)}
											className="h-6 w-6 text-muted-foreground hover:text-foreground cursor-pointer"
											disabled={isUploading}
										>
											<X className="h-4 w-4" />
										</Button>
									</div>
								))}
							</div>
						)}
					</div>

					{isUploading && (
						<div className="space-y-2">
							<div className="flex justify-between text-xs">
								<span>Uploading...</span>
								<span>{uploadProgress}%</span>
							</div>
							<Progress value={uploadProgress} className="h-2" />
						</div>
					)}
				</div>

				<DialogFooter className="sm:justify-between">
					<Button
						type="button"
						variant="outline"
						onClick={onClose}
						disabled={isUploading}
						className="border-white/20 bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
					>
						Cancel
					</Button>
					<Button
						type="button"
						onClick={handleUpload}
						disabled={
							selectedFiles.length === 0 ||
							isUploading ||
							(selectedFolder === "new" && !newFolderName.trim()) ||
							!selectedFolder
						}
						className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
					>
						{isUploading ? (
							<>
								<Loader2 className="h-4 w-4 mr-2 animate-spin" />
								Uploading...
							</>
						) : (
							"Upload"
						)}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
