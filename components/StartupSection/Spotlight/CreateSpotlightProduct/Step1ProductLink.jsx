"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Step1ProductLink({
	productLink,
	setProductLink,
	formData,
	updateFormData,
	isResubmission,
	setIsResubmission,
	existingProducts,
	selectedExistingProduct,
	setSelectedExistingProduct,
}) {
	const [linkError, setLinkError] = useState(false);

	const handleLinkChange = (e) => {
		setProductLink(e.target.value);
		setLinkError(false);
	};

	const handleExistingProductSelect = (product) => {
		setSelectedExistingProduct(product);
		updateFormData({
			title: product.title,
			tagline: product.tagline,
			socialLinks: product.socialLinks,
			aboutCompany: product.aboutCompany,
			coreValueProposition: product.coreValueProposition,
			tags: product.tags,
			industry: product.industry,
			logo: product.logo,
			banner: product.banner,
			productImages: product.productImages,
			makers: product.makers,
			pricing: product.pricing,
			priceAmount: product.priceAmount,
			priceType: product.priceType,
			promoCode: product.promoCode,
			stage: product.stage,
		});
	};

	const industryOptions = [
		"AI/ML",
		"Agritech",
		"Consumer",
		"Digital Entertainment",
		"Edtech",
		"Fintech",
		"HealthTech",
		"Media",
		"Mobility",
		"SaaS",
		"IOT",
	];

	return (
		<div className="space-y-6">
			<div className="space-y-2 text-center">
				<h3 className="text-xl font-bold">
					Found a cool product you want everyone to know about?
				</h3>
				<p className="text-gray-400">
					Or maybe you made one yourself and want the world to know about it?
					You're in the right place. So relax and follow the steps.
				</p>
			</div>

			<div className="flex flex-col sm:flex-row gap-4 justify-center">
				<Button
					variant={isResubmission ? "outline" : "default"}
					className={`flex-1 ${
						!isResubmission ? "bg-orange-600 hover:bg-orange-700" : ""
					}`}
					onClick={() => {
						setIsResubmission(false);
						setSelectedExistingProduct(null);
						updateFormData({
							title: "",
							productLink: "",
							industry: "",
						});
					}}
				>
					Submit New Product
				</Button>
				<Button
					variant={isResubmission ? "default" : "outline"}
					className={`flex-1 ${
						isResubmission ? "bg-orange-600 hover:bg-orange-700" : ""
					}`}
					onClick={() => setIsResubmission(true)}
				>
					Resubmit Existing Product
				</Button>
			</div>

			{isResubmission ? (
				<div className="space-y-4">
					<Label>Select Existing Product</Label>
					<div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
						{existingProducts.length > 0 ? (
							existingProducts.map((product) => (
								<div
									key={product._id}
									className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
										selectedExistingProduct?._id === product._id
											? "bg-orange-600/20 border border-orange-600"
											: "bg-gray-800 hover:bg-gray-700 border border-transparent"
									}`}
									onClick={() => handleExistingProductSelect(product)}
								>
									<Avatar className="h-12 w-12 rounded-md">
										<AvatarImage
											src={product.logo || "/placeholder.svg"}
											alt={product.title}
										/>
										<AvatarFallback className="rounded-md bg-gray-700">
											{product.title.charAt(0)}
										</AvatarFallback>
									</Avatar>
									<div className="flex-1">
										<h4 className="font-medium">{product.title}</h4>
										<p className="text-sm text-gray-400">{product.tagline}</p>
									</div>
								</div>
							))
						) : (
							<p className="text-center text-gray-400 py-4">
								No existing products found
							</p>
						)}
					</div>
				</div>
			) : (
				<>
					<div className="space-y-2">
						<Label htmlFor="product-title">Name of the product</Label>
						<Input
							id="product-title"
							value={formData.title}
							onChange={(e) => updateFormData({ title: e.target.value })}
							placeholder="Enter product name"
							className="bg-gray-800 border-gray-700"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="product-link">Link to the product</Label>
						<Input
							id="product-link"
							type="url"
							value={productLink}
							onChange={handleLinkChange}
							placeholder="Enter the product's website URL"
							className={`bg-gray-800 border-gray-700 ${
								linkError ? "border-red-500" : ""
							}`}
						/>
						{linkError && (
							<p className="text-sm text-red-500">Please enter a valid URL</p>
						)}
					</div>

					<div className="space-y-2">
						<Label htmlFor="industry">Industry</Label>
						<Select
							value={formData.industry}
							onValueChange={(value) => updateFormData({ industry: value })}
						>
							<SelectTrigger
								id="industry"
								className="bg-gray-800 border-gray-700"
							>
								<SelectValue placeholder="Select an industry" />
							</SelectTrigger>
							<SelectContent className="bg-gray-800 border-gray-700">
								{industryOptions.map((industry) => (
									<SelectItem key={industry} value={industry} className="capitalize hover:bg-gray-700 cursor-pointer">
										{industry}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</>
			)}
		</div>
	);
}
