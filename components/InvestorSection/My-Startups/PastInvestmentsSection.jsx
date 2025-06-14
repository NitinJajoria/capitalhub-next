"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import SectionHeader from "@/components/InvestorSection/My-Startups/SectionHeader.jsx";
import PastInvestmentCard from "@/components/InvestorSection/My-Startups/cards/PastInvestmentCard.jsx";
import AddPastInvestmentPopup from "@/components/InvestorSection/My-Startups/popups/AddPastInvestmentPopup.jsx";
import EditPastInvestmentsPopup from "@/components/InvestorSection/My-Startups/popups/EditPastInvestmentsPopup.jsx";
import LoadingCards from "@/components/InvestorSection/My-Startups/LoadingCards.jsx";

export default function PastInvestmentsSection({
	pastInvestments,
	setPastInvestments,
	isLoading,
}) {
	const [showAddDialog, setShowAddDialog] = useState(false);
	const [showEditDialog, setShowEditDialog] = useState(false);

	return (
		<Card className="p-6 bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<SectionHeader
				title="Past Investments"
				className="border-lime-500"
				noDivider={true}
				actions={
					<div className="flex gap-2">
						<Button
							size="sm"
							className="bg-lime-600 hover:bg-lime-700"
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

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
				{isLoading ? (
					<LoadingCards count={2} variant="past" />
				) : pastInvestments && pastInvestments.length > 0 ? (
					pastInvestments.map((investment, index) => (
						<motion.div
							key={investment._id || index}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.1 }}
						>
							<PastInvestmentCard investment={investment} />
						</motion.div>
					))
				) : (
					<div className="col-span-2 p-8 text-center">
						<p className="text-gray-500">No past investments found</p>
					</div>
				)}
			</div>

			<AddPastInvestmentPopup
				open={showAddDialog}
				onOpenChange={setShowAddDialog}
				onAdd={(newInvestment) => {
					setPastInvestments([...pastInvestments, newInvestment]);
				}}
			/>

			<EditPastInvestmentsPopup
				open={showEditDialog}
				onOpenChange={setShowEditDialog}
				pastInvestments={pastInvestments}
				setPastInvestments={setPastInvestments}
			/>
		</Card>
	);
}
