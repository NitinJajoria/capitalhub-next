"use client";

import { useRef } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { X, Plus, Upload } from "lucide-react";

export default function Step3Media({ formData, updateFormData }) {
	// Refs for file inputs
	const logoInputRef = useRef(null);
	const bannerInputRef = useRef(null);
	const productImagesInputRefs = useRef(
		Array(formData.productImages.length)
			.fill()
			.map(() => null)
	);

	// File conversion utilities
	const convertToBase64 = (file) => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(reader.result);
			reader.onerror = (error) => reject(error);
		});
	};

	const handleFileChange = async (e, field) => {
		if (e.target.files && e.target.files[0]) {
			try {
				const base64String = await convertToBase64(e.target.files[0]);
				updateFormData({ [field]: base64String });
			} catch (error) {
				console.error("Error converting file to base64:", error);
			}
		}
	};

	const handleProductImageFileChange = async (e, index) => {
		if (e.target.files && e.target.files[0]) {
			try {
				const base64String = await convertToBase64(e.target.files[0]);
				const updatedImages = [...formData.productImages];
				updatedImages[index] = base64String;
				updateFormData({ productImages: updatedImages });
			} catch (error) {
				console.error("Error converting file to base64:", error);
			}
		}
	};

	// Helper function to display file name from base64
	const getFileNameFromBase64 = (base64String) => {
		if (!base64String) return "";
		const fileType = base64String.split(";")[0].split("/")[1];
		return `image.${fileType}`;
	};

	// Handle product images
	const addProductImage = () => {
		updateFormData({
			productImages: [...formData.productImages, ""],
		});

		// Need to update the references in the next render
		setTimeout(() => {
			productImagesInputRefs.current = productImagesInputRefs.current.slice(
				0,
				formData.productImages.length + 1
			);
		}, 0);
	};

	const removeProductImage = (index) => {
		const updatedImages = [...formData.productImages];
		updatedImages.splice(index, 1);
		updateFormData({ productImages: updatedImages });

		// Need to update the references in the next render
		setTimeout(() => {
			productImagesInputRefs.current = productImagesInputRefs.current.slice(
				0,
				updatedImages.length
			);
		}, 0);
	};

	return (
		<div className="space-y-8">
			<h3 className="text-xl font-bold">Media</h3>

			{/* Logo Upload */}
			<div className="space-y-4">
				<Label>Logo</Label>
				<div className="flex flex-col sm:flex-row gap-4 items-start">
					<input
						type="file"
						ref={logoInputRef}
						onChange={(e) => handleFileChange(e, "logo")}
						accept="image/*"
						className="hidden"
					/>
					<Button
						type="button"
						variant="outline"
						onClick={() => logoInputRef.current.click()}
						className="h-auto py-2 px-4 bg-gray-800 border-gray-700"
					>
						<Upload className="h-4 w-4 mr-2" />
						{formData.logo ? "Change Logo" : "Upload Logo"}
					</Button>

					{formData.logo && (
						<div className="flex flex-col items-center gap-2">
							<div className="relative">
								<img
									src={formData.logo || "/placeholder.svg"}
									alt="Logo Preview"
									className="w-24 h-24 object-contain bg-gray-800 rounded-lg p-2"
								/>
								<Button
									type="button"
									variant="destructive"
									size="icon"
									className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
									onClick={() => updateFormData({ logo: "" })}
								>
									<X className="h-3 w-3" />
									<span className="sr-only">Remove</span>
								</Button>
							</div>
							<span className="text-xs text-gray-400">
								{getFileNameFromBase64(formData.logo)}
							</span>
						</div>
					)}
				</div>
			</div>

			{/* Banner Upload */}
			<div className="space-y-4">
				<Label>Banner Image (Recommended size: 1200×630)</Label>
				<div className="flex flex-col gap-4">
					<input
						type="file"
						ref={bannerInputRef}
						onChange={(e) => handleFileChange(e, "banner")}
						accept="image/*"
						className="hidden"
					/>
					<Button
						type="button"
						variant="outline"
						onClick={() => bannerInputRef.current.click()}
						className="h-auto py-2 px-4 bg-gray-800 border-gray-700 w-fit"
					>
						<Upload className="h-4 w-4 mr-2" />
						{formData.banner ? "Change Banner" : "Upload Banner"}
					</Button>

					{formData.banner && (
						<div className="relative w-full">
							<img
								src={formData.banner || "/placeholder.svg"}
								alt="Banner Preview"
								className="w-full max-h-[200px] object-cover rounded-lg"
							/>
							<Button
								type="button"
								variant="destructive"
								size="icon"
								className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/50 hover:bg-black/70"
								onClick={() => updateFormData({ banner: "" })}
							>
								<X className="h-4 w-4" />
								<span className="sr-only">Remove</span>
							</Button>
							<span className="block mt-1 text-xs text-gray-400">
								{getFileNameFromBase64(formData.banner)}
							</span>
						</div>
					)}
				</div>
			</div>

			{/* Gallery Images */}
			<div className="space-y-4">
				<Label>Gallery (1270×760px)</Label>
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
					{formData.productImages.map((image, index) => (
						<div key={`gallery-${index}`} className="space-y-2">
							<div className="flex items-center gap-2">
								<input
									type="file"
									ref={(el) => (productImagesInputRefs.current[index] = el)}
									onChange={(e) => handleProductImageFileChange(e, index)}
									accept="image/*"
									className="hidden"
								/>
								<Button
									type="button"
									variant="outline"
									onClick={() => productImagesInputRefs.current[index].click()}
									className="h-auto py-2 px-4 bg-gray-800 border-gray-700 flex-1"
								>
									<Upload className="h-4 w-4 mr-2" />
									{image ? "Change Image" : "Upload Image"}
								</Button>
								<Button
									type="button"
									variant="ghost"
									size="icon"
									onClick={() => removeProductImage(index)}
									disabled={formData.productImages.length === 1}
									className="h-10 w-10 rounded-full hover:bg-gray-700"
								>
									<X className="h-4 w-4" />
									<span className="sr-only">Remove</span>
								</Button>
							</div>

							{image && (
								<div className="relative">
									<img
										src={image || "/placeholder.svg"}
										alt={`Gallery Image ${index + 1}`}
										className="w-full h-40 object-cover rounded-lg"
									/>
									<span className="block mt-1 text-xs text-gray-400">
										{getFileNameFromBase64(image)}
									</span>
								</div>
							)}
						</div>
					))}
				</div>

				<Button
					type="button"
					variant="outline"
					onClick={addProductImage}
					className="mt-2"
				>
					<Plus className="h-4 w-4 mr-2" />
					Add Product Image
				</Button>
			</div>
		</div>
	);
}
