"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import CreateProductPopup from "@/components/StartupSection/Spotlight/CreateSpotlightProduct/CreateSpotlightProduct.jsx";
import ProductRequestPopup from "@/components/StartupSection/Spotlight/ProductRequestPopup/ProductRequestPopup.jsx";

export default function ActionButtons() {
	const [isCreateProductOpen, setIsCreateProductOpen] = useState(false);
	const [isProductRequestOpen, setIsProductRequestOpen] = useState(false);

	const handleOpenCreateProduct = () => {
		setIsCreateProductOpen(true);
	};

	const handleCloseCreateProduct = () => {
		setIsCreateProductOpen(false);
	};

	const handleSubmitProduct = (formData) => {
		console.log("Product submitted:", formData);
		// Here you would typically make an API call to save the product
		handleCloseCreateProduct();
	};

	return (
		<>
			<motion.div
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				className="w-full sm:w-auto"
			>
				<Button
					className="w-full bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2 rounded-full"
					size="lg"
					onClick={handleOpenCreateProduct}
				>
					<Plus size={18} />
					<span>Post an Idea</span>
				</Button>
			</motion.div>

			<motion.div
				whileHover={{ scale: 1.05 }}
				whileTap={{ scale: 0.95 }}
				className="w-full sm:w-auto"
			>
				<Button
					className="w-full bg-indigo-500 hover:bg-indigo-600 text-white flex items-center gap-2 rounded-full"
					size="lg"
					onClick={() => setIsProductRequestOpen(true)}
				>
					<FileText size={18} />
					<span>View Requests</span>
				</Button>
			</motion.div>

			{/* Create Product Popup */}
			<CreateProductPopup
				isOpen={isCreateProductOpen}
				onClose={handleCloseCreateProduct}
				// onSubmit={handleSubmitProduct}
				// initialData={productToEdit}
				// isEditing={!!productToEdit}
			/>

			{/* Product Request Popup */}
			<ProductRequestPopup
				open={isProductRequestOpen}
				onOpenChange={setIsProductRequestOpen}
				isAdmin={false}
			/>
		</>
	);
}
