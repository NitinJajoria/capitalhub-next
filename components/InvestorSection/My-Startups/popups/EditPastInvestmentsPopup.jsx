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

export default function EditPastInvestmentsPopup({
	open,
	onOpenChange,
	pastInvestments,
	setPastInvestments,
}) {
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleDelete = (investmentId) => {
		setPastInvestments(
			pastInvestments.filter((item) => item._id !== investmentId)
		);
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-md bg-[var(--background-primary)] border-white/20">
				<DialogHeader>
					<DialogTitle className="text-xl">Edit Past Investments</DialogTitle>
				</DialogHeader>

				<div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
					{pastInvestments.length > 0 ? (
						pastInvestments.map((investment) => (
							<div
								key={investment._id}
								className="flex items-center justify-between p-3 bg-[var(--background-secondary)] border-white/20 rounded-md"
							>
								<div className="flex items-center gap-3">
									<div className="w-10 h-10 rounded-md overflow-hidden bg-gray-700 flex-shrink-0">
										{investment.logo ? (
											<Image
												src={investment.logo || "/placeholder.svg"}
												alt={investment.name}
												width={40}
												height={40}
												className="object-cover w-full h-full"
											/>
										) : (
											<div className="bg-gradient-to-br from-lime-600 to-lime-800 w-full h-full flex items-center justify-center">
												<span className="font-bold text-white">
													{investment.name?.charAt(0) || "S"}
												</span>
											</div>
										)}
									</div>
									<span className="font-medium">{investment.name}</span>
								</div>
								<Button
									variant="ghost"
									size="icon"
									className="text-red-500 hover:text-red-300 hover:bg-red-950 cursor-pointer"
									onClick={() => handleDelete(investment._id)}
								>
									<Trash2 className="w-5 h-5" />
								</Button>
							</div>
						))
					) : (
						<p className="text-center text-gray-400 py-4">
							No past investments to edit
						</p>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
}
