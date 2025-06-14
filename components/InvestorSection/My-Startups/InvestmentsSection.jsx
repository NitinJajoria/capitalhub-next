"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import SectionHeader from "@/components/InvestorSection/My-Startups/SectionHeader.jsx";
import InvestmentCard from "@/components/InvestorSection/My-Startups/cards/InvestmentCard.jsx";
import AddInvestmentPopup from "@/components/InvestorSection/My-Startups/popups/AddInvestmentPopup.jsx";
import EditInvestmentsPopup from "@/components/InvestorSection/My-Startups/popups/EditInvestmentsPopup.jsx";
import LoadingCards from "@/components/InvestorSection/My-Startups/LoadingCards.jsx";

export default function InvestmentsSection({
	investments,
	setInvestments,
	isLoading,
}) {
	const [showAddDialog, setShowAddDialog] = useState(false);
	const [showEditDialog, setShowEditDialog] = useState(false);

	return (
		<div className="space-y-4">
			<SectionHeader
				title="My Investments"
				className="border-lime-500"
				actions={
					<div className="flex gap-2">
						<Button
							size="sm"
							className="bg-lime-500 hover:bg-lime-600"
							onClick={() => setShowAddDialog(true)}
						>
							<Plus className="w-4 h-4 mr-1" />
							Add
						</Button>
						<Button
							size="sm"
							variant="outline"
							className="border-lime-500 text-lime-500 hover:bg-lime-950"
							onClick={() => setShowEditDialog(true)}
						>
							<Edit className="w-4 h-4 mr-1" />
							Edit
						</Button>
					</div>
				}
			/>

			<ScrollArea className="w-full whitespace-nowrap pb-4">
				<div className="flex space-x-4 py-2">
					{isLoading ? (
						<LoadingCards count={3} />
					) : investments && investments.length > 0 ? (
						investments.map((investment, index) => (
							<motion.div
								key={investment._id || index}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: index * 0.1 }}
								className="w-[400px]"
							>
								<InvestmentCard investment={investment} />
							</motion.div>
						))
					) : (
						<div className="px-4 py-8 text-center min-w-full">
							<p className="text-gray-500">No investments found</p>
						</div>
					)}
				</div>
				<ScrollBar orientation="horizontal" />
			</ScrollArea>

			<AddInvestmentPopup
				open={showAddDialog}
				onOpenChange={setShowAddDialog}
				onAdd={(newInvestment) => {
					setInvestments([...investments, newInvestment]);
				}}
			/>

			<EditInvestmentsPopup
				open={showEditDialog}
				onOpenChange={setShowEditDialog}
				investments={investments}
				setInvestments={setInvestments}
			/>
		</div>
	);
}
