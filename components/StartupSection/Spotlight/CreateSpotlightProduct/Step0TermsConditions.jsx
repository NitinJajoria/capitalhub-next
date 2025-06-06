"use client";

import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Step0TermsConditions({ formData, updateFormData }) {
	const termsAndConditions = `By submitting your product to CapitalHub, you agree to the following terms and conditions:

1. Content Ownership: You confirm that you own or have the necessary rights to all content submitted, including images, text, and other materials.

2. Accuracy of Information: You warrant that all information provided about your product is accurate, truthful, and not misleading.

3. Intellectual Property: You retain ownership of your intellectual property, but grant CapitalHub a non-exclusive license to display and promote your product on the platform.

4. Community Guidelines: You agree to comply with CapitalHub's community guidelines and maintain professional conduct in all interactions.

5. Data Privacy: You acknowledge that your product information will be publicly visible and agree to the processing of your data in accordance with our privacy policy.

6. Updates and Modifications: You agree to keep your product information up to date and notify CapitalHub of any significant changes.

7. Termination: CapitalHub reserves the right to remove your product listing if it violates our terms or community guidelines.

8. Liability: You agree to indemnify CapitalHub against any claims arising from your product submission or content.

9. Changes to Terms: CapitalHub may modify these terms at any time, and continued use of the platform constitutes acceptance of modified terms.

10. Governing Law: These terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in Mumbai.`;

	return (
		<div className="space-y-6">
			<div className="space-y-2">
				<h3 className="text-xl font-bold">Terms and Conditions</h3>
				<p className="text-gray-400">
					Please review and accept the terms and conditions to submit your
					product.
				</p>
			</div>

			<div className="space-y-4">
				<ScrollArea className="h-[300px] w-full rounded-md border border-gray-700 bg-gray-800 p-4">
					<div className="space-y-4 text-sm leading-relaxed">
						{termsAndConditions.split("\n\n").map((paragraph, index) => (
							<p key={index} className="text-gray-300">
								{paragraph}
							</p>
						))}
					</div>
				</ScrollArea>

				<div className="flex items-center space-x-2">
					<Checkbox
						id="terms"
						checked={formData.termsAccepted || false}
						onCheckedChange={(checked) =>
							updateFormData({ termsAccepted: checked })
						}
					/>
					<Label
						htmlFor="terms"
						className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					>
						I have read and agree to the terms and conditions
					</Label>
				</div>
			</div>
		</div>
	);
}
