"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
	Send,
	ImageIcon,
	Video,
	FileText,
	Link,
	Smile,
	Plus,
	X,
	Paperclip,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";
import EmojiPicker from "emoji-picker-react";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

export default function ChatInput({
	onSendMessage,
	userOneLink = "sample-onelink",
	userOneLinkId = "12345",
	isInvestor = false,
}) {
	const [message, setMessage] = useState("");
	const [showEmojiPicker, setShowEmojiPicker] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);
	const [selectedVideo, setSelectedVideo] = useState(null);
	const [selectedDocument, setSelectedDocument] = useState(null);
	const [showPreview, setShowPreview] = useState(false);

	const textareaRef = useRef(null);
	const imageInputRef = useRef(null);
	const videoInputRef = useRef(null);
	const documentInputRef = useRef(null);

	// Helper function to convert file to base64
	const getBase64 = (file) => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(reader.result);
			reader.onerror = (error) => reject(error);
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (
			!message.trim() &&
			!selectedImage &&
			!selectedVideo &&
			!selectedDocument
		) {
			return;
		}

		const messageData = {
			text: message.trim(),
			image: null,
			video: null,
			document: null,
			documentName: null,
		};

		try {
			// Process attachments
			if (selectedImage) {
				messageData.image = await getBase64(selectedImage);
			}
			if (selectedVideo) {
				messageData.video = await getBase64(selectedVideo);
			}
			if (selectedDocument) {
				// For demo purposes, we'll just store the file info
				// In production, you'd upload to S3 or your storage service
				messageData.document = await getBase64(selectedDocument);
				messageData.documentName = selectedDocument.name;
			}

			onSendMessage(messageData);
			clearInputs();
		} catch (error) {
			console.error("Error processing attachments:", error);
		}
	};

	const handleKeyPress = (e) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSubmit(e);
		}
	};

	const handleTextareaChange = (e) => {
		setMessage(e.target.value);
		// Auto-resize textarea
		if (textareaRef.current) {
			textareaRef.current.style.height = "auto";
			textareaRef.current.style.height = `${Math.min(
				textareaRef.current.scrollHeight,
				120
			)}px`;
		}
	};

	const handleFileChange = (event, type) => {
		const file = event.target.files[0];
		if (!file) return;

		switch (type) {
			case "image":
				if (file.type.includes("image")) {
					setSelectedImage(file);
					setShowPreview(true);
				}
				break;
			case "video":
				if (file.type.includes("video")) {
					setSelectedVideo(file);
					setShowPreview(true);
				}
				break;
			case "document":
				setSelectedDocument(file);
				setShowPreview(true);
				break;
		}

		// Reset input
		event.target.value = "";
	};

	const handleAttachment = (type) => {
		switch (type) {
			case "document":
				documentInputRef.current?.click();
				break;
			case "image":
				imageInputRef.current?.click();
				break;
			case "video":
				videoInputRef.current?.click();
				break;
			case "onelink":
				handleOnelinkClick();
				break;
		}
	};

	const handleOnelinkClick = () => {
		let oneLinkUrl = "";

		if (userOneLink) {
			if (isInvestor) {
				oneLinkUrl = `https://thecapitalhub.in/investor/onelink/${userOneLink}/${userOneLinkId}`;
			} else {
				oneLinkUrl = `https://thecapitalhub.in/onelink/${userOneLink}/${userOneLinkId}`;
			}
		}

		setMessage(oneLinkUrl);
	};

	const removeAttachment = (type) => {
		switch (type) {
			case "image":
				setSelectedImage(null);
				break;
			case "video":
				setSelectedVideo(null);
				break;
			case "document":
				setSelectedDocument(null);
				break;
		}

		// Hide preview if no attachments left
		if (!selectedImage && !selectedVideo && !selectedDocument) {
			setShowPreview(false);
		}
	};

	const clearInputs = () => {
		setMessage("");
		setSelectedImage(null);
		setSelectedVideo(null);
		setSelectedDocument(null);
		setShowPreview(false);
		if (textareaRef.current) {
			textareaRef.current.style.height = "auto";
		}
	};

	const onEmojiClick = (emojiObject) => {
		setMessage((prevMessage) => prevMessage + emojiObject.emoji);
		setShowEmojiPicker(false);
	};

	const hasAttachments = selectedImage || selectedVideo || selectedDocument;

	return (
		<motion.div
			initial={{ y: 20, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.3 }}
			className="p-4 border-t border-white/20 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60"
		>
			{/* Hidden file inputs */}
			<input
				type="file"
				ref={imageInputRef}
				accept="image/*"
				onChange={(e) => handleFileChange(e, "image")}
				className="hidden"
			/>
			<input
				type="file"
				ref={videoInputRef}
				accept="video/*"
				onChange={(e) => handleFileChange(e, "video")}
				className="hidden"
			/>
			<input
				type="file"
				ref={documentInputRef}
				accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx"
				onChange={(e) => handleFileChange(e, "document")}
				className="hidden"
			/>

			{/* Attachment Preview */}
			{showPreview && hasAttachments && (
				<motion.div
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					className="mb-4 p-4 bg-white/90 dark:bg-slate-800/90 rounded-xl border border-white/30 backdrop-blur-sm"
				>
					<div className="flex items-center justify-between mb-3">
						<h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
							Attachments
						</h4>
						<Button
							variant="ghost"
							size="sm"
							onClick={() => {
								clearInputs();
							}}
							className="h-6 w-6 p-0"
						>
							<X className="h-4 w-4" />
						</Button>
					</div>

					<div className="space-y-3">
						{/* Image Preview */}
						{selectedImage && (
							<div className="flex items-center gap-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
								<img
									src={URL.createObjectURL(selectedImage) || "/placeholder.svg"}
									alt="Preview"
									className="w-12 h-12 object-cover rounded"
								/>
								<div className="flex-1">
									<p className="text-sm font-medium text-gray-700 dark:text-gray-300">
										{selectedImage.name}
									</p>
									<p className="text-xs text-gray-500">
										{(selectedImage.size / 1024 / 1024).toFixed(2)} MB
									</p>
								</div>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => removeAttachment("image")}
									className="h-6 w-6 p-0"
								>
									<X className="h-4 w-4" />
								</Button>
							</div>
						)}

						{/* Video Preview */}
						{selectedVideo && (
							<div className="flex items-center gap-3 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
								<div className="w-12 h-12 bg-purple-100 dark:bg-purple-800 rounded flex items-center justify-center">
									<Video className="h-6 w-6 text-purple-600 dark:text-purple-400" />
								</div>
								<div className="flex-1">
									<p className="text-sm font-medium text-gray-700 dark:text-gray-300">
										{selectedVideo.name}
									</p>
									<p className="text-xs text-gray-500">
										{(selectedVideo.size / 1024 / 1024).toFixed(2)} MB
									</p>
								</div>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => removeAttachment("video")}
									className="h-6 w-6 p-0"
								>
									<X className="h-4 w-4" />
								</Button>
							</div>
						)}

						{/* Document Preview */}
						{selectedDocument && (
							<div className="flex items-center gap-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
								<div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded flex items-center justify-center">
									<FileText className="h-6 w-6 text-green-600 dark:text-green-400" />
								</div>
								<div className="flex-1">
									<p className="text-sm font-medium text-gray-700 dark:text-gray-300">
										{selectedDocument.name}
									</p>
									<p className="text-xs text-gray-500">
										{(selectedDocument.size / 1024 / 1024).toFixed(2)} MB
									</p>
								</div>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => removeAttachment("document")}
									className="h-6 w-6 p-0"
								>
									<X className="h-4 w-4" />
								</Button>
							</div>
						)}
					</div>
				</motion.div>
			)}

			<form onSubmit={handleSubmit} className="flex items-end gap-3">
				{/* Attachment Menu */}

				<TooltipProvider>
					<DropdownMenu>
						<Tooltip>
							<TooltipTrigger asChild>
								<DropdownMenuTrigger asChild>
									<Button
										variant="secondary"
										size="icon"
										className="size-10 p-0 shrink-0 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
									>
										<Paperclip className="h-10 w-10" />
									</Button>
								</DropdownMenuTrigger>
							</TooltipTrigger>
							<TooltipContent>
								<p>Attach files</p>
							</TooltipContent>
						</Tooltip>
						<DropdownMenuContent
							side="top"
							align="start"
							className="w-48 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all border-white/20"
						>
							<DropdownMenuItem
								onClick={() => handleAttachment("document")}
								className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600"
							>
								<FileText className="h-4 w-4 mr-2" />
								Document
							</DropdownMenuItem>
							<DropdownMenuItem
								onClick={() => handleAttachment("image")}
								className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600"
							>
								<ImageIcon className="h-4 w-4 mr-2" />
								Photo
							</DropdownMenuItem>
							<DropdownMenuItem
								onClick={() => handleAttachment("video")}
								className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600"
							>
								<Video className="h-4 w-4 mr-2" />
								Video
							</DropdownMenuItem>
							<DropdownMenuItem
								onClick={() => handleAttachment("onelink")}
								className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600"
							>
								<Link className="h-4 w-4 mr-2" />
								OneLink
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</TooltipProvider>

				{/* Message Input */}
				<div className="flex-1 relative">
					<motion.div whileFocus={{ scale: 1.02 }} className="relative">
						<Textarea
							ref={textareaRef}
							value={message}
							onChange={handleTextareaChange}
							onKeyPress={handleKeyPress}
							placeholder="Type your message..."
							className="min-h-[44px] max-h-[120px] resize-none pr-12 bg-white/80 dark:bg-slate-800/80 border-white/30 focus:border-blue-300 focus:ring-blue-200 backdrop-blur-sm rounded-xl"
							rows={1}
						/>

						{/* Emoji Button */}
						<TooltipProvider>
							<Popover open={showEmojiPicker} onOpenChange={setShowEmojiPicker}>
								<Tooltip>
									<TooltipTrigger asChild>
										<PopoverTrigger asChild>
											<Button
												type="button"
												variant="ghost"
												size="sm"
												className="absolute right-2 top-2 h-8 w-8 p-0 hover:bg-white/60 dark:hover:bg-slate-700/60"
											>
												<Smile className="h-4 w-4" />
											</Button>
										</PopoverTrigger>
									</TooltipTrigger>
									<TooltipContent>
										<p>Add emoji</p>
									</TooltipContent>
								</Tooltip>
								<PopoverContent className="w-auto p-0" side="top" align="end">
									<EmojiPicker onEmojiClick={onEmojiClick} />
								</PopoverContent>
							</Popover>
						</TooltipProvider>
					</motion.div>
				</div>

				{/* Send Button */}
				<TooltipProvider>
					<Tooltip>
						<TooltipTrigger asChild>
							<motion.div
								initial={{ scale: 0 }}
								animate={{ scale: 1 }}
								exit={{ scale: 0 }}
							>
								<Button
									type="submit"
									size="sm"
									disabled={!message.trim() && !hasAttachments}
									className="h-10 w-10 p-0 shrink-0 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl hover:scale-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
								>
									<Send className="h-4 w-4" />
								</Button>
							</motion.div>
						</TooltipTrigger>
						<TooltipContent>
							<p>Send message</p>
						</TooltipContent>
					</Tooltip>
				</TooltipProvider>
			</form>
		</motion.div>
	);
}
