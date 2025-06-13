"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/tabs/OverviewTab.jsx";
import InvestorsTab from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/tabs/InvestorsTab.jsx";
import DocumentsTab from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/tabs/DocumentsTab.jsx";
import FounderTab from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/tabs/FounderTab.jsx";

export default function DealTabs({ deal }) {
	const [activeTab, setActiveTab] = useState("overview");

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.4 }}
		>
			<Tabs
				value={activeTab}
				onValueChange={setActiveTab}
				className="space-y-6"
			>
				<TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-5 bg-[var(--background-primary)] border-white/20">
					<TabsTrigger
						value="overview"
						className="data-[state=active]:bg-lime-500 hover:bg-lime-500/20 data-[state=active]:text-white cursor-pointer"
					>
						Overview
					</TabsTrigger>
					<TabsTrigger
						value="investors"
						className="data-[state=active]:bg-lime-500 hover:bg-lime-500/20 data-[state=active]:text-white cursor-pointer"
					>
						Investors
					</TabsTrigger>
					<TabsTrigger
						value="documents"
						className="data-[state=active]:bg-lime-500 hover:bg-lime-500/20 data-[state=active]:text-white cursor-pointer"
					>
						Documents
					</TabsTrigger>
					<TabsTrigger
						value="founder"
						className="data-[state=active]:bg-lime-500 hover:bg-lime-500/20 data-[state=active]:text-white cursor-pointer"
					>
						Founder
					</TabsTrigger>
				</TabsList>

				<TabsContent value="overview">
					<OverviewTab deal={deal} />
				</TabsContent>

				<TabsContent value="investors">
					<InvestorsTab investors={deal.interestedInvestors} />
				</TabsContent>

				<TabsContent value="documents">
					<DocumentsTab deal={deal} />
				</TabsContent>

				<TabsContent value="founder">
					<FounderTab founder={deal.startupId.founderId} />
				</TabsContent>
			</Tabs>
		</motion.div>
	);
}
