"use client";

import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/ui/LoadingSpinner.jsx";

// Lazy loaded step components for code splitting
const Step0TermsConditions = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step0TermsConditions.jsx"
	)
);
const Step1ProductLink = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step1ProductLink.jsx"
	)
);
const Step2MainInfo = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step2MainInfo.jsx"
	)
);
const Step3Media = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step3Media.jsx"
	)
);
const Step4Makers = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step4Makers.jsx"
	)
);
const Step5Extras = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step5Extras.jsx"
	)
);
const Step6FundingStage = lazy(() =>
	import(
		"@/components/StartupSection/Spotlight/CreateSpotlightProduct/Step6FundingStage.jsx"
	)
);

export default function CreateProductPopup({
	isOpen,
	onClose,
	onSubmit,
	initialData,
	isEditing = false,
}) {
	const [step, setStep] = useState(isEditing ? 2 : 1);
	const [productLink, setProductLink] = useState(
		initialData?.productLink || ""
	);
	const [isResubmission, setIsResubmission] = useState(false);
	const [selectedExistingProduct, setSelectedExistingProduct] = useState(null);
	const [existingProducts, setExistingProducts] = useState([]);
	const [formData, setFormData] = useState({
		// Step 0: Terms and Conditions
		termsAccepted: initialData?.termsAccepted || false,

		// Step 1: Product Link - handled separately

		// Step 2: Main Info
		title: initialData?.title || "",
		tagline: initialData?.tagline || "",
		socialLinks: initialData?.socialLinks || {
			website: "",
			twitter: "",
			instagram: "",
			linkedin: "",
		},
		aboutCompany: initialData?.aboutCompany || "",
		coreValueProposition: initialData?.coreValueProposition || [""],
		tags: initialData?.tags || [""],
		industry: initialData?.industry || "",
		firstComment: initialData?.firstComment || "",

		// Step 3: Media
		logo: initialData?.logo || "",
		banner: initialData?.banner || "",
		productImages: initialData?.productImages || [""],

		// Step 4: Makers
		makers: initialData?.makers || [],

		// Step 5: Extras
		pricing: initialData?.pricing || "Free",
		priceAmount: initialData?.priceAmount || "",
		priceType: initialData?.priceType || "One-time",
		promoCode: initialData?.promoCode || "",

		// Step 6: Funding Stage
		stage: initialData?.stage || "Idea",
		kycDocuments: initialData?.kycDocuments || {
			aadharCard: "",
			panCard: "",
		},
		pitchDeck: initialData?.pitchDeck || {
			document: "",
			requestedFromAnalyst: false,
		},
	});

	// Initialize form data in edit mode
	useEffect(() => {
		if (isEditing && initialData) {
			console.log("Initializing edit mode with data:", initialData);

			// Set product link
			setProductLink(
				initialData.productLink || initialData?.socialLinks?.website || ""
			);

			// Set form data with all fields from initialData
			setFormData({
				// Step 0: Terms and Conditions
				termsAccepted: initialData.termsAccepted || false,

				// Step 2: Main Info
				title: initialData.title || "",
				tagline: initialData.tagline || "",
				socialLinks: initialData.socialLinks || {
					website: "",
					twitter: "",
					instagram: "",
					linkedin: "",
				},
				aboutCompany: initialData.aboutCompany || "",
				coreValueProposition:
					Array.isArray(initialData.coreValueProposition) &&
					initialData.coreValueProposition.length > 0
						? initialData.coreValueProposition
						: [""],
				tags:
					Array.isArray(initialData.tags) && initialData.tags.length > 0
						? initialData.tags
						: [""],
				industry: initialData.industry || "",
				firstComment:
					typeof initialData.firstComment === "string"
						? initialData.firstComment
						: "",

				// Step 3: Media
				logo: initialData.logo || "",
				banner: initialData.banner || "",
				productImages:
					Array.isArray(initialData.productImages) &&
					initialData.productImages.length > 0
						? initialData.productImages
						: [""],

				// Step 4: Makers
				makers:
					Array.isArray(initialData.makers) && initialData.makers.length > 0
						? initialData.makers.map((maker) => ({
								_id: maker._id,
								firstName: maker.firstName,
								lastName: maker.lastName,
								profilePicture: maker.profilePicture,
								userName: maker.userName,
						  }))
						: [],

				// Step 5: Extras
				pricing: initialData.pricing || "Free",
				priceAmount: initialData.priceAmount || "",
				priceType: initialData.priceType || "One-time",
				promoCode: initialData.promoCode || "",

				// Step 6: Funding Stage
				stage: initialData.stage || "Idea",
				kycDocuments: initialData.kycDocuments || {
					aadharCard: "",
					panCard: "",
				},
				pitchDeck: initialData.pitchDeck || {
					document: "",
					requestedFromAnalyst: false,
				},
			});
		}
	}, [isEditing, initialData]);

	// Fetch user's existing products
	useEffect(() => {
		const fetchExistingProducts = async () => {
			try {
				// This would be replaced with your actual API call
				const mockProducts = [
					{
						_id: "1",
						title: "Product 1",
						tagline: "Amazing product 1",
						logo: "https://via.placeholder.com/100",
					},
					{
						_id: "2",
						title: "Product 2",
						tagline: "Amazing product 2",
						logo: "https://via.placeholder.com/100",
					},
				];
				setExistingProducts(mockProducts);
			} catch (error) {
				console.error("Error fetching existing products:", error);
			}
		};

		if (isOpen && !isEditing) {
			fetchExistingProducts();
		}
	}, [isOpen, isEditing]);

	// Handle form updates
	const updateFormData = (updates) => {
		setFormData((prev) => ({
			...prev,
			...updates,
		}));
	};

	// Navigation between steps
	const goToNextStep = () => {
		// Validate Step 1: Terms and Conditions
		if (step === 1 && !isEditing) {
			if (!formData.termsAccepted) {
				// Show error if terms not accepted
				return;
			}
			setStep(step + 1);
			return;
		}

		// Validate Step 2: Product Link
		if (step === 2 && !isEditing) {
			if (!productLink.trim() && !isResubmission) {
				// Show error if link is empty
				return;
			}

			if (isResubmission && !selectedExistingProduct) {
				return;
			}

			// Basic URL validation
			if (!isResubmission) {
				let url = productLink.trim();
				if (!/^https?:\/\//i.test(url)) {
					url = "https://" + url;
					setProductLink(url);
				}
			}

			setStep(step + 1);
		} else {
			// In editing mode, skip step 6 and 7
			if (isEditing && step === 5) {
				handleSubmit();
				return;
			}
			// Other steps don't need validation for now
			setStep(step + 1);
		}
	};

	const goToPrevStep = () => {
		setStep(step - 1);
	};

	// Form submission
	const handleSubmit = () => {
		if (isEditing) {
			// For editing, only include fields that have changed
			const originalData = initialData || {};
			const changedData = {};

			// Track which fields have changed
			Object.keys(formData).forEach((key) => {
				// Skip firstComment entirely when editing
				if (key === "firstComment") {
					return;
				}

				// Special handling for arrays and objects - deep comparison
				if (Array.isArray(formData[key])) {
					// Skip empty arrays in the comparison
					const formDataArray = formData[key].filter(
						(item) => item !== "" && item !== null && item !== undefined
					);
					const originalDataArray = Array.isArray(originalData[key])
						? originalData[key].filter(
								(item) => item !== "" && item !== null && item !== undefined
						  )
						: [];

					if (
						JSON.stringify(formDataArray) !== JSON.stringify(originalDataArray)
					) {
						changedData[key] = formDataArray.length > 0 ? formDataArray : [""];
					}
				} else if (
					typeof formData[key] === "object" &&
					formData[key] !== null
				) {
					if (
						JSON.stringify(formData[key]) !==
						JSON.stringify(originalData[key] || {})
					) {
						changedData[key] = formData[key];
					}
				} else if (formData[key] !== originalData[key]) {
					changedData[key] = formData[key];
				}
			});

			// Always include critical fields required by the backend
			changedData.productLink =
				initialData.productLink || initialData?.socialLinks?.website || "";

			// Ensure industry is included
			if (!changedData.industry) {
				changedData.industry = initialData.industry || formData.industry;
			}

			// Ensure title is included
			if (!changedData.title) {
				changedData.title = initialData.title || formData.title;
			}

			// Ensure socialLinks is properly structured
			if (!changedData.socialLinks && formData.socialLinks) {
				changedData.socialLinks = {
					...(initialData.socialLinks || {}),
					...formData.socialLinks,
				};
			}

			// Always preserve the original firstComment
			if (initialData.firstComment) {
				changedData.firstComment = initialData.firstComment;
			}

			console.log("Submitting changed data:", changedData);
			// Submit only the changed data
			onSubmit(changedData);
		} else {
			// For new submission, include all fields
			const completeFormData = {
				...formData,
				socialLinks: {
					...formData.socialLinks,
					website: productLink,
				},
				productLink: productLink,
			};

			// Only add firstComment if it's not empty
			if (formData.firstComment && formData.firstComment.trim()) {
				completeFormData.firstComment = formData.firstComment;
			}

			// Add existingProductId if this is a resubmission
			if (isResubmission && selectedExistingProduct) {
				completeFormData.existingProductId = selectedExistingProduct._id;
			}

			onSubmit(completeFormData);
		}

		onClose();
		// Reset form state
		setStep(1);
		setProductLink("");
		setIsResubmission(false);
		setSelectedExistingProduct(null);
		setFormData({
			termsAccepted: false,
			title: "",
			tagline: "",
			socialLinks: {
				website: "",
				twitter: "",
				instagram: "",
				linkedin: "",
			},
			aboutCompany: "",
			coreValueProposition: [""],
			tags: [""],
			firstComment: "",
			logo: "",
			banner: "",
			productImages: [""],
			makers: [],
			pricing: "Free",
			priceAmount: "",
			priceType: "One-time",
			promoCode: "",
			stage: "Idea",
			kycDocuments: {
				aadharCard: "",
				panCard: "",
			},
			pitchDeck: {
				document: "",
				requestedFromAnalyst: false,
			},
		});
	};

	// Close on escape key
	useEffect(() => {
		const handleEscKey = (e) => {
			if (e.key === "Escape") {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener("keydown", handleEscKey);
		}

		return () => {
			document.removeEventListener("keydown", handleEscKey);
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	const totalSteps = isEditing ? 5 : 7;

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-y-auto"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					// onClick={onClose}
				>
					<motion.div
						className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#121212] rounded-lg shadow-xl m-4"
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						exit={{ scale: 0.9, opacity: 0 }}
						transition={{ type: "spring", damping: 25, stiffness: 300 }}
						onClick={(e) => e.stopPropagation()}
					>
						{/* Header */}
						<div className="flex items-center justify-between p-4 border-b border-gray-800">
							<h2 className="text-xl font-bold">Submit a product</h2>
							<Button
								variant="ghost"
								size="icon"
								className="rounded-full"
								onClick={onClose}
							>
								<X className="h-5 w-5" />
								<span className="sr-only">Close</span>
							</Button>
						</div>

						{/* Progress Steps */}
						<div className="px-6 py-4">
							<div className="flex items-center justify-center">
								{!isEditing && (
									<>
										<StepIndicator number={1} active={step >= 1} />
										<StepConnector active={step >= 2} />
										<StepIndicator number={2} active={step >= 2} />
										<StepConnector active={step >= 3} />
									</>
								)}
								<StepIndicator
									number={isEditing ? 1 : 3}
									active={step >= (isEditing ? 2 : 3)}
								/>
								<StepConnector active={step >= (isEditing ? 3 : 4)} />
								<StepIndicator
									number={isEditing ? 2 : 4}
									active={step >= (isEditing ? 3 : 4)}
								/>
								<StepConnector active={step >= (isEditing ? 4 : 5)} />
								<StepIndicator
									number={isEditing ? 3 : 5}
									active={step >= (isEditing ? 4 : 5)}
								/>
								{!isEditing && (
									<>
										<StepConnector active={step >= 6} />
										<StepIndicator number={6} active={step >= 6} />
										<StepConnector active={step >= 7} />
										<StepIndicator number={7} active={step >= 7} />
									</>
								)}
							</div>
						</div>

						{/* Form Content */}
						<div className="p-6">
							<AnimatePresence mode="wait">
								<motion.div
									key={`step-${step}`}
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -10 }}
									transition={{ duration: 0.3 }}
								>
									<Suspense fallback={<LoadingSpinner />}>
										{/* Step 1: Terms and Conditions - Only show in non-editing mode */}
										{step === 1 && !isEditing && (
											<Step0TermsConditions
												formData={formData}
												updateFormData={updateFormData}
											/>
										)}

										{/* Step 2: Product Link - Only show in non-editing mode */}
										{step === 2 && !isEditing && (
											<Step1ProductLink
												productLink={productLink}
												setProductLink={setProductLink}
												formData={formData}
												updateFormData={updateFormData}
												isResubmission={isResubmission}
												setIsResubmission={setIsResubmission}
												existingProducts={existingProducts}
												selectedExistingProduct={selectedExistingProduct}
												setSelectedExistingProduct={setSelectedExistingProduct}
											/>
										)}

										{/* Step 3: Main Info */}
										{step === (isEditing ? 2 : 3) && (
											<Step2MainInfo
												formData={formData}
												updateFormData={updateFormData}
												productLink={productLink}
												isEditing={isEditing}
											/>
										)}

										{/* Step 4: Media */}
										{step === (isEditing ? 3 : 4) && (
											<Step3Media
												formData={formData}
												updateFormData={updateFormData}
											/>
										)}

										{/* Step 5: Makers */}
										{step === (isEditing ? 4 : 5) && (
											<Step4Makers
												formData={formData}
												updateFormData={updateFormData}
											/>
										)}

										{/* Step 6: Extras - Only show in non-editing mode */}
										{step === 6 && !isEditing && (
											<Step5Extras
												formData={formData}
												updateFormData={updateFormData}
											/>
										)}

										{/* Step 7: Funding Stage - Only show in non-editing mode */}
										{step === 7 && !isEditing && (
											<Step6FundingStage
												formData={formData}
												updateFormData={updateFormData}
											/>
										)}
									</Suspense>

									{/* Navigation Buttons */}
									<div className="flex justify-between mt-8">
										{step > 1 && (
											<Button
												variant="outline"
												onClick={goToPrevStep}
												className="w-24"
											>
												Back
											</Button>
										)}
										{step < totalSteps ? (
											<Button
												onClick={goToNextStep}
												className="ml-auto w-24 bg-orange-600 hover:bg-orange-700"
												disabled={
													(step === 1 && !formData.termsAccepted) ||
													(step === 2 &&
														!isResubmission &&
														!productLink.trim()) ||
													(step === 2 &&
														isResubmission &&
														!selectedExistingProduct)
												}
											>
												Next
											</Button>
										) : (
											<Button
												onClick={handleSubmit}
												className="ml-auto w-32 bg-orange-600 hover:bg-orange-700"
											>
												{isEditing ? "Save Changes" : "Submit Product"}
											</Button>
										)}
									</div>
								</motion.div>
							</AnimatePresence>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}

// Step indicator component
function StepIndicator({ number, active }) {
	return (
		<div
			className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium transition-colors ${
				active ? "bg-orange-600 text-white" : "bg-gray-700 text-gray-300"
			}`}
		>
			{number}
		</div>
	);
}

// Step connector component
function StepConnector({ active }) {
	return (
		<div className="h-[2px] w-12 mx-1">
			<div
				className={`h-full ${
					active ? "bg-orange-600" : "bg-gray-700"
				} transition-colors`}
			></div>
		</div>
	);
}
