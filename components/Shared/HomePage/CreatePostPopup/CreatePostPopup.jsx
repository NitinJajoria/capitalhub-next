"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";

// Import custom components
import PostHeader from "./PostHeader";
import PostEditor from "./PostEditor";
import MediaToolbar from "./MediaToolbar";
import FileInputs from "./FileInputs";
import LinkedInShare from "./LinkedInShare";
import PollPopup from "./PollPopup";
import ImageCropper from "./ImageCropper";
import {
	ImagePreviewGrid,
	VideoPreview,
	DocumentPreview,
} from "./MediaPreview";
import useFileHandler from "./useFileHandler";

// Import mention suggestion configuration
import { suggestion } from "./MentionSuggestion";

/**
 * Main post creation popup component
 */
const CreatePostPopup = ({
	user,
	isOpen,
	onClose,
	onSubmit,
	isInvestor = false,
	communityId,
}) => {
	// State management
	const [postText, setPostText] = useState("");
	const [postType, setPostType] = useState("public");
	const [shareOnLinkedIn, setShareOnLinkedIn] = useState(false);
	const [pollOptions, setPollOptions] = useState([]);
	const [showPollPopup, setShowPollPopup] = useState(false);
	const [posting, setPosting] = useState(false);
	const [suggestions, setSuggestions] = useState([]);

	// Refs for file inputs
	const imageInputRef = useRef(null);
	const videoInputRef = useRef(null);
	const documentInputRef = useRef(null);

	// Use custom hook for file handling
	const {
		selectedImages,
		previewImages,
		selectedVideo,
		previewVideo,
		selectedDocument,
		cropImage,
		setCropImage,
		handleFileChange,
		handleRemoveImage,
		handleRemoveVideo,
		handleRemoveDocument,
		handleCropComplete,
		resetFiles,
	} = useFileHandler();

	// Handle editor content update
	const handleEditorUpdate = ({ editor }) => {
		setPostText(editor.getHTML());
	};

	// Media input handlers
	const handleImageClick = () => imageInputRef.current?.click();
	const handleVideoClick = () => videoInputRef.current?.click();
	const handleDocumentClick = () => documentInputRef.current?.click();
	const handlePollClick = () => setShowPollPopup(true);

	// Poll handlers
	const handleSavePoll = (options, allowMultiple) => {
		setPollOptions(
			options.map((option) => ({
				text: option,
				allowMultiple,
			}))
		);
		setShowPollPopup(false);
	};

	// Handle form submission
	const handleSubmit = async (e) => {
		e.preventDefault();
		setPosting(true);

		try {
			// Basic validation
			if (
				!postText &&
				!selectedImages.length &&
				!selectedVideo &&
				!selectedDocument &&
				!pollOptions.length
			) {
				setPosting(false);
				return;
			}

			// Create form data for submission
			const formData = new FormData();
			formData.append("description", postText);

			// Add images
			selectedImages.forEach((image, index) => {
				formData.append(`images[${index}]`, image);
			});

			// Add video if present
			if (selectedVideo) {
				formData.append("video", selectedVideo);
			}

			// Add document if present
			if (selectedDocument) {
				formData.append("document", selectedDocument);
			}

			// Add post type
			formData.append("postType", postType);

			// Add share on LinkedIn flag
			if (shareOnLinkedIn) {
				formData.append("shareOnLinkedIn", true);
			}

			// Add poll options
			if (pollOptions.length) {
				formData.append("pollOptions", JSON.stringify(pollOptions));
			}

			await onSubmit(formData);
			resetFiles();
			onClose();
		} catch (error) {
			console.error(error);
		} finally {
			setPosting(false);
		}
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="fixed inset-0 bg-white/20 flex justify-center items-center z-50"
				>
					<Card className="w-full max-w-3xl bg-[var(--background-primary)] border-none">
						<CardHeader className="pb-6">
							<PostHeader
								user={user}
								postType={postType}
								setPostType={setPostType}
								onClose={onClose}
								communityId={communityId}
								isInvestor={isInvestor}
							/>
						</CardHeader>
						<CardContent>
							<PostEditor
								onUpdate={handleEditorUpdate}
								suggestionConfig={suggestion}
								initialContent={postText}
								suggestions={suggestions}
							/>

							{/* Media previews */}
							<ImagePreviewGrid
								images={previewImages}
								onRemove={handleRemoveImage}
							/>
							<VideoPreview
								videoSrc={previewVideo}
								videoType={selectedVideo?.type}
								onRemove={handleRemoveVideo}
							/>
							{selectedDocument && (
								<DocumentPreview
									document={selectedDocument}
									onRemove={handleRemoveDocument}
								/>
							)}

							{/* Media toolbar */}
							<div className="mt-4 flex justify-between items-center p-2 border border-white/20 rounded-xl bg-[var(--background-secondary)]">
								<MediaToolbar
									onImageClick={handleImageClick}
									onVideoClick={handleVideoClick}
									onDocumentClick={handleDocumentClick}
									onPollClick={handlePollClick}
									isInvestor={isInvestor}
								/>
								<Button
									onClick={handleSubmit}
									disabled={
										posting ||
										(!postText &&
											!selectedImages.length &&
											!selectedVideo &&
											!selectedDocument &&
											!pollOptions.length)
									}
									className={
										isInvestor
											? "bg-lime-500 hover:bg-lime-600"
											: "bg-orange-500 hover:bg-orange-600"
									}
								>
									{posting ? "Posting..." : "Post"}
								</Button>
							</div>

							{/* LinkedIn share option */}
							{/* <LinkedInShare
								checked={shareOnLinkedIn}
								onChange={setShareOnLinkedIn}
							/> */}
						</CardContent>

						{/* Hidden file inputs */}
						<FileInputs
							imageRef={imageInputRef}
							videoRef={videoInputRef}
							documentRef={documentInputRef}
						/>
					</Card>

					{/* Conditional rendering of popups */}
					{showPollPopup && (
						<PollPopup
							onSave={handleSavePoll}
							onClose={() => setShowPollPopup(false)}
							initialOptions={["", ""]}
						/>
					)}

					{cropImage && (
						<ImageCropper
							image={cropImage}
							onComplete={handleCropComplete}
							onCancel={() => setCropImage(null)}
						/>
					)}
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default CreatePostPopup;
