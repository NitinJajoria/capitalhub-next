"use client";

import { useState, useEffect } from "react";

// Constants
const IMAGE_MAX_SIZE_MB = 10; // 10MB
const VIDEO_MAX_SIZE_MB = 100; // 100MB
const DOCUMENT_MAX_SIZE_MB = 50; // 50MB

/**
 * Custom hook for handling file uploads
 */
const useFileHandler = () => {
	const [selectedImages, setSelectedImages] = useState([]);
	const [previewImages, setPreviewImages] = useState([]);
	const [selectedVideo, setSelectedVideo] = useState(null);
	const [previewVideo, setPreviewVideo] = useState("");
	const [selectedDocument, setSelectedDocument] = useState(null);
	const [cropImage, setCropImage] = useState(null);

	// Clean up on unmount
	useEffect(() => {
		return () => {
			// Revoke object URLs to prevent memory leaks
			previewImages.forEach(URL.revokeObjectURL);
			if (previewVideo) URL.revokeObjectURL(previewVideo);
		};
	}, [previewImages, previewVideo]);

	const handleFileChange = (event) => {
		const files = Array.from(event.target.files);

		if (event.target.name === "image") {
			// Handle image uploads
			if (selectedImages.length + files.length > 5) {
				alert("You can only upload up to 5 images");
				return;
			}

			const validImages = files.filter((file) => {
				const fileSizeInMB = file.size / (1024 * 1024);
				if (fileSizeInMB > IMAGE_MAX_SIZE_MB) {
					alert(
						`Image ${file.name} exceeds the maximum allowed size of ${IMAGE_MAX_SIZE_MB}MB.`
					);
					return false;
				}
				return file.type.includes("image");
			});

			if (validImages.length === 0) return;

			// Create preview URLs
			const newPreviewImages = validImages.map((file) =>
				URL.createObjectURL(file)
			);

			setSelectedImages((prev) => [...prev, ...validImages]);
			setPreviewImages((prev) => [...prev, ...newPreviewImages]);

			// Show cropper for first image
			if (validImages.length > 0) {
				setCropImage(newPreviewImages[0]);
			}
		} else if (
			event.target.name === "video" &&
			files[0]?.type.includes("video")
		) {
			// Handle video upload
			const file = files[0];
			const fileSizeInMB = file.size / (1024 * 1024);

			if (fileSizeInMB > VIDEO_MAX_SIZE_MB) {
				alert(`Video size must be under ${VIDEO_MAX_SIZE_MB}MB`);
				return;
			}

			setSelectedVideo(file);
			setPreviewVideo(URL.createObjectURL(file));
		} else if (event.target.name === "document") {
			// Handle document upload
			const file = files[0];
			const fileSizeInMB = file.size / (1024 * 1024);

			if (fileSizeInMB > DOCUMENT_MAX_SIZE_MB) {
				alert(`Document size must be under ${DOCUMENT_MAX_SIZE_MB}MB`);
				return;
			}

			setSelectedDocument(file);
		}
	};

	const handleRemoveImage = (indexToRemove) => {
		setSelectedImages((prev) => prev.filter((_, i) => i !== indexToRemove));
		setPreviewImages((prev) => {
			// Revoke the URL to prevent memory leaks
			URL.revokeObjectURL(prev[indexToRemove]);
			return prev.filter((_, i) => i !== indexToRemove);
		});
	};

	const handleRemoveVideo = () => {
		if (previewVideo) URL.revokeObjectURL(previewVideo);
		setPreviewVideo("");
		setSelectedVideo(null);
	};

	const handleRemoveDocument = () => {
		setSelectedDocument(null);
	};

	const handleCropComplete = (croppedImage) => {
		// In a real implementation, you would save the cropped image data
		setCropImage(null);
	};

	const resetFiles = () => {
		// Revoke object URLs to prevent memory leaks
		previewImages.forEach(URL.revokeObjectURL);
		if (previewVideo) URL.revokeObjectURL(previewVideo);

		setSelectedImages([]);
		setPreviewImages([]);
		setSelectedVideo(null);
		setPreviewVideo("");
		setSelectedDocument(null);
		setCropImage(null);
	};

	return {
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
	};
};

export default useFileHandler;
