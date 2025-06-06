"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function Step5Extras({ formData, updateFormData }) {
	return (
		<div className="space-y-6">
			<h3 className="text-xl font-bold">Extras</h3>

			<div className="space-y-4">
				<div className="space-y-2">
					<Label>Pricing</Label>
					<RadioGroup
						value={formData.pricing}
						onValueChange={(value) => updateFormData({ pricing: value })}
						className="flex flex-col sm:flex-row gap-4"
					>
						<div className="flex items-center space-x-2">
							<RadioGroupItem value="Free" id="free" />
							<Label htmlFor="free" className="cursor-pointer">
								Free
							</Label>
						</div>
						<div className="flex items-center space-x-2">
							<RadioGroupItem value="Paid" id="paid" />
							<Label htmlFor="paid" className="cursor-pointer">
								Paid
							</Label>
						</div>
						<div className="flex items-center space-x-2">
							<RadioGroupItem value="Trial" id="trial" />
							<Label htmlFor="trial" className="cursor-pointer">
								Trial Available
							</Label>
						</div>
					</RadioGroup>

					{(formData.pricing === "Paid" || formData.pricing === "Trial") && (
						<div className="flex gap-4 mt-4">
							<div className="flex items-center">
								<div className="flex items-center h-10 rounded-l-md border border-r-0 border-gray-700 bg-gray-800 px-3">
									<span className="text-gray-400">₹</span>
								</div>
								<Input
									type="number"
									name="priceAmount"
									value={formData.priceAmount}
									onChange={(e) =>
										updateFormData({ priceAmount: e.target.value })
									}
									placeholder="0"
									min="0"
									step="1"
									className="rounded-l-none bg-gray-800 border-gray-700"
								/>
							</div>
							<Select
								value={formData.priceType}
								onValueChange={(value) => updateFormData({ priceType: value })}
							>
								<SelectTrigger className="bg-gray-800 border-gray-700 w-[180px]">
									<SelectValue placeholder="Price type" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="One-time">One-time</SelectItem>
									<SelectItem value="Monthly">Monthly</SelectItem>
									<SelectItem value="Yearly">Yearly</SelectItem>
								</SelectContent>
							</Select>
						</div>
					)}
				</div>

				<div className="space-y-2">
					<Label htmlFor="promoCode">Promo Code (For subscribers only)</Label>
					<Input
						id="promoCode"
						value={formData.promoCode}
						onChange={(e) => updateFormData({ promoCode: e.target.value })}
						placeholder="Enter promo code if available"
						className="bg-gray-800 border-gray-700"
					/>
				</div>

				<div className="space-y-2">
					<Label htmlFor="stage">Funding Stage</Label>
					<Select
						value={formData.stage}
						onValueChange={(value) => updateFormData({ stage: value })}
					>
						<SelectTrigger id="stage" className="bg-gray-800 border-gray-700">
							<SelectValue placeholder="Select funding stage" />
						</SelectTrigger>
						<SelectContent className="bg-gray-800 border-gray-700">
							<SelectItem
								value="Idea"
								className="hover:bg-gray-700 cursor-pointer"
							>
								Idea
							</SelectItem>
							<SelectItem
								value="Early"
								className="hover:bg-gray-700 cursor-pointer"
							>
								Early
							</SelectItem>
							<SelectItem
								value="Growth"
								className="hover:bg-gray-700 cursor-pointer"
							>
								Growth
							</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>
		</div>
	);
}
