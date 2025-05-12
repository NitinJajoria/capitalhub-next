"use client";

import React from "react";
import { FiX, FiFile } from "react-icons/fi";
import { Button } from "@/components/ui/button";

/**
 * Component for rendering image previews
 */
export const ImagePreviewGrid = ({ images, onRemove }) => {
	if (images.length === 0) return null;

	return (
		<div className="grid grid-cols-3 gap-2 mt-4">
			{images.map((img, index) => (
				<div key={index} className="relative group">
					<img
						src={img}
						alt={`Preview ${index + 1}`}
						className="w-full h-24 object-cover rounded-md"
					/>
					<button
						className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
						onClick={() => onRemove(index)}
					>
						<FiX className="h-4 w-4" />
					</button>
				</div>
			))}
		</div>
	);
};

/**
 * Component for rendering video preview
 */
export const VideoPreview = ({ videoSrc, videoType, onRemove }) => {
	if (!videoSrc) return null;

	return (
		<div className="mt-4 relative group">
			<video controls className="w-full rounded-md max-h-64">
				<source src={videoSrc} type={videoType} />
				Your browser does not support the video tag.
			</video>
			<button
				className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
				onClick={onRemove}
			>
				<FiX className="h-4 w-4" />
			</button>
		</div>
	);
};

/**
 * Component for rendering document preview
 */
export const DocumentPreview = ({ document, onRemove }) => {
	if (!document) return null;

	return (
		<div className="mt-4 p-3 border rounded-md flex items-center justify-between">
			<div className="flex items-center gap-2">
				<FiFile className="h-5 w-5 text-blue-500" />
				<span className="text-sm truncate max-w-xs">{document.name}</span>
			</div>
			<Button variant="ghost" size="sm" onClick={onRemove}>
				<FiX className="h-4 w-4" />
			</Button>
		</div>
	);
};
