"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import SectionHeader from "@/components/InvestorSection/My-Startups/SectionHeader.jsx";
import InterestCard from "@/components/InvestorSection/My-Startups/cards/InterestCard.jsx";
import EditInterestsPopup from "@/components/InvestorSection/My-Startups/popups/EditInterestsPopup.jsx";
import LoadingCards from "@/components/InvestorSection/My-Startups/LoadingCards.jsx";

export default function InterestsSection({
	interests,
	setInterests,
	isLoading,
}) {
	const [showEditDialog, setShowEditDialog] = useState(false);

	return (
		<div className="space-y-4">
			<SectionHeader
				title="My Interests"
				className="border-lime-500"
				actions={
					<Button
						size="sm"
						variant="outline"
						className="border-lime-500 text-lime-500 hover:bg-lime-950"
						onClick={() => setShowEditDialog(true)}
					>
						<Edit className="w-4 h-4 mr-1" />
						Edit
					</Button>
				}
			/>

			<ScrollArea className="w-full whitespace-nowrap pb-4">
				<div className="flex space-x-4 py-2">
					{isLoading ? (
						<LoadingCards count={3} />
					) : interests && interests.length > 0 ? (
						interests.map((interest, index) => (
							<motion.div
								key={interest._id || index}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: index * 0.1 }}
								className="w-[400px]"
							>
								<InterestCard interest={interest} />
							</motion.div>
						))
					) : (
						<div className="px-4 py-8 text-center min-w-full">
							<p className="text-gray-500">No interests found</p>
						</div>
					)}
				</div>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>

			<EditInterestsPopup
				open={showEditDialog}
				onOpenChange={setShowEditDialog}
				interests={interests}
				setInterests={setInterests}
			/>
		</div>
	);
}
