"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Lightbulb, Rocket, TrendingUp } from "lucide-react";

export default function Step6FundingStage({ formData, updateFormData }) {
	const [formErrors, setFormErrors] = useState({});

	const handleStageSelect = (stage) => {
		updateFormData({ stage });
	};

	const handleKYCFileChange = async (e, documentType) => {
		if (e.target.files && e.target.files[0]) {
			try {
				const file = e.target.files[0];
				const base64 = await convertToBase64(file);
				updateFormData({
					kycDocuments: {
						...formData.kycDocuments,
						[documentType]: base64,
					},
				});
			} catch (error) {
				console.error("Error converting file:", error);
			}
		}
	};

	const handlePitchDeckFileChange = async (e) => {
		if (e.target.files && e.target.files[0]) {
			try {
				const file = e.target.files[0];
				const base64 = await convertToBase64(file);
				updateFormData({
					pitchDeck: {
						...formData.pitchDeck,
						document: base64,
					},
				});
			} catch (error) {
				console.error("Error converting file:", error);
			}
		}
	};

	const handlePitchDeckRequestChange = (checked) => {
		updateFormData({
			pitchDeck: {
				...formData.pitchDeck,
				requestedFromAnalyst: checked,
			},
		});
	};

	const convertToBase64 = (file) => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(reader.result);
			reader.onerror = (error) => reject(error);
		});
	};

	return (
		<div className="space-y-6">
			<div className="space-y-2">
				<h3 className="text-xl font-bold">Funding Stage</h3>
				<p className="text-gray-400">
					Select the current stage of your startup
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div
					className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
						formData.stage === "Idea"
							? "border-orange-600 bg-orange-600/10"
							: "border-gray-700 bg-gray-800 hover:border-gray-600"
					}`}
					onClick={() => handleStageSelect("Idea")}
				>
					<div className="text-center space-y-3">
						<div className="flex justify-center">
							<Lightbulb className="h-8 w-8 text-orange-500" />
						</div>
						<h4 className="font-semibold">Idea Stage</h4>
						<p className="text-sm text-gray-400">
							Just starting out with a brilliant concept. Your product is in the
							ideation phase, and you're looking to validate your idea and
							gather initial feedback.
						</p>
					</div>
				</div>

				<div
					className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
						formData.stage === "Early"
							? "border-orange-600 bg-orange-600/10"
							: "border-gray-700 bg-gray-800 hover:border-gray-600"
					}`}
					onClick={() => handleStageSelect("Early")}
				>
					<div className="text-center space-y-3">
						<div className="flex justify-center">
							<Rocket className="h-8 w-8 text-orange-500" />
						</div>
						<h4 className="font-semibold">Early Stage</h4>
						<p className="text-sm text-gray-400">
							You have an MVP or prototype ready. Your product is being tested
							with early users, and you're gathering valuable market feedback.
						</p>
					</div>
				</div>

				<div
					className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
						formData.stage === "Growth"
							? "border-orange-600 bg-orange-600/10"
							: "border-gray-700 bg-gray-800 hover:border-gray-600"
					}`}
					onClick={() => handleStageSelect("Growth")}
				>
					<div className="text-center space-y-3">
						<div className="flex justify-center">
							<TrendingUp className="h-8 w-8 text-orange-500" />
						</div>
						<h4 className="font-semibold">Growth Stage</h4>
						<p className="text-sm text-gray-400">
							Your product has proven market fit and is generating revenue.
							You're ready to scale operations and expand your market presence.
						</p>
					</div>
				</div>
			</div>

			{/* KYC and Pitch Deck section for Early and Growth stages */}
			{(formData.stage === "Early" || formData.stage === "Growth") && (
				<div className="space-y-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
					<div className="space-y-4">
						<h4 className="font-semibold">KYC Documents</h4>
						<p className="text-sm text-gray-400">
							Please upload your KYC documents for verification (mandatory).
						</p>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="aadhar">Aadhar Card *</Label>
								<Input
									id="aadhar"
									type="file"
									accept=".pdf,.jpg,.jpeg,.png"
									onChange={(e) => handleKYCFileChange(e, "aadharCard")}
									className="bg-gray-800 border-gray-700"
								/>
								{formErrors.aadharCard && (
									<p className="text-sm text-red-500">
										{formErrors.aadharCard}
									</p>
								)}
							</div>

							<div className="space-y-2">
								<Label htmlFor="pan">PAN Card *</Label>
								<Input
									id="pan"
									type="file"
									accept=".pdf,.jpg,.jpeg,.png"
									onChange={(e) => handleKYCFileChange(e, "panCard")}
									className="bg-gray-800 border-gray-700"
								/>
								{formErrors.panCard && (
									<p className="text-sm text-red-500">{formErrors.panCard}</p>
								)}
							</div>
						</div>
					</div>

					<div className="space-y-4">
						<h4 className="font-semibold">Pitch Deck</h4>
						<p className="text-sm text-gray-400">
							Please either upload your pitch deck or request a review
							(mandatory).
						</p>

						<div className="space-y-4">
							<div className="space-y-2">
								<Label htmlFor="pitch-deck">Upload Pitch Deck</Label>
								<Input
									id="pitch-deck"
									type="file"
									accept=".pdf,.ppt,.pptx"
									onChange={handlePitchDeckFileChange}
									className="bg-gray-800 border-gray-700"
								/>
							</div>

							<div className="flex items-center space-x-2">
								<Checkbox
									id="pitch-help"
									checked={formData.pitchDeck?.requestedFromAnalyst || false}
									onCheckedChange={handlePitchDeckRequestChange}
								/>
								<Label htmlFor="pitch-help" className="text-sm">
									Help me build my pitchdeck (If you don't have a pitchdeck,
									tick the button to get help from our team.)
								</Label>
							</div>

							{formErrors.pitchDeck && (
								<p className="text-sm text-red-500">{formErrors.pitchDeck}</p>
							)}
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
