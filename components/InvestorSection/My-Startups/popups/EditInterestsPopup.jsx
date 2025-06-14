"use client";

import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import Image from "next/image";

export default function EditInterestsPopup({
	open,
	onOpenChange,
	interests,
	setInterests,
}) {
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleDelete = (interestId) => {
		setInterests(interests.filter((item) => item._id !== interestId));
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md bg-[var(--background-primary)] border-white/20">
				<DialogHeader>
					<DialogTitle className="text-xl">Edit Interests</DialogTitle>
				</DialogHeader>

				<div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
					{interests.length > 0 ? (
						interests.map((interest) => {
							// Get company data from either interest.data or interest directly
							const companyData = interest.data || interest;
							const displayName = companyData.company || companyData.name;

							return (
								<div
									key={interest._id}
									className="flex items-center justify-between p-3 bg-[var(--background-secondary)] border-white/20 rounded-md"
								>
									<div className="flex items-center gap-3">
										<div className="w-10 h-10 rounded-md overflow-hidden bg-gray-700 flex-shrink-0">
											{companyData.logo ? (
												<Image
													src={companyData.logo || "/placeholder.svg"}
													alt={displayName}
													width={40}
													height={40}
													className="object-cover w-full h-full"
												/>
											) : (
												<div className="bg-gradient-to-br from-blue-600 to-blue-800 w-full h-full flex items-center justify-center">
													<span className="font-bold text-white">
														{displayName?.charAt(0) || "S"}
													</span>
												</div>
											)}
										</div>
										<span className="font-medium">{displayName}</span>
									</div>
									<Button
										variant="ghost"
										size="icon"
										className="text-red-500 hover:text-red-300 hover:bg-red-950 cursor-pointer"
										onClick={() => handleDelete(interest._id)}
									>
										<Trash2 className="w-5 h-5" />
									</Button>
								</div>
							);
						})
					) : (
						<p className="text-center text-gray-400 py-4">
							No interests to edit
						</p>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
}
