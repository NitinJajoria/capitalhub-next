"use client";

import React from "react";
import { FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";

/**
 * Component for cropping images
 */
const ImageCropper = ({ image, onComplete, onCancel }) => {
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<Card className="w-[90%] max-w-2xl">
				<CardHeader>
					<div className="flex justify-between items-center">
						<h3 className="text-lg font-medium">Crop Image</h3>
						<Button variant="ghost" size="sm" onClick={onCancel}>
							<FiX />
						</Button>
					</div>
				</CardHeader>
				<CardContent>
					<div className="h-64 bg-slate-100 flex items-center justify-center">
						{/* Implement actual cropper here */}
						<img
							src={image}
							alt="Preview"
							className="max-h-full object-contain"
						/>
					</div>
				</CardContent>
				<CardFooter className="flex justify-end space-x-2">
					<Button variant="outline" onClick={onCancel}>
						Cancel
					</Button>
					<Button onClick={() => onComplete(image)}>Crop</Button>
				</CardFooter>
			</Card>
		</div>
	);
};

export default ImageCropper;
