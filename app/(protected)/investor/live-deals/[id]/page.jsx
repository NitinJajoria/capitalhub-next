"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import DealHeader from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/DealHeader.jsx";
import FundingProgress from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/FundingProgress.jsx";
import KeyHighlights from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/KeyHighlights.jsx";
import DealTabs from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/DealTabs.jsx";
import LoadingSkeleton from "@/components/InvestorSection/Live-Deals/DealsDetailsPage/LoadingSkeleton.jsx";
import { mockDealDetails } from "@/constants/LiveDealsDetails.js";

export default function DealDetailsPage() {
	const params = useParams();
	const router = useRouter();
	const [deal, setDeal] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isInterested, setIsInterested] = useState(false);

	useEffect(() => {
		const fetchDealDetails = async () => {
			setIsLoading(true);
			await new Promise((resolve) => setTimeout(resolve, 1000));

			const dealData = mockDealDetails[params.id];
			if (dealData) {
				setDeal(dealData);
			} else {
				router.push("/investor/live-deals");
			}
			setIsLoading(false);
		};

		if (params.id) {
			fetchDealDetails();
		}
	}, [params.id, router]);

	const handleInterestToggle = () => {
		setIsInterested(!isInterested);
	};

	if (isLoading) {
		return (
			<div className="min-h-screen">
				<div className="p-8">
					<LoadingSkeleton />
				</div>
			</div>
		);
	}

	if (!deal) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
				<div className="text-center">
					<h2 className="text-2xl font-semibold text-gray-600 mb-2">
						Deal not found
					</h2>
					<Link href="/investor/live-deals">
						<button className="px-4 py-2 bg-lime-500 text-white rounded-lg hover:bg-lime-600">
							Back to Live Deals
						</button>
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen">
			<div className="p-8">
				{/* Back Button */}
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					className="mb-6"
				>
					<Link href="/investor/live-deals">
						<button className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-[var(--background-tertiary)] rounded-xl">
							<ArrowLeft className="w-4 h-4" />
							Back to Live Deals
						</button>
					</Link>
				</motion.div>

				<div className="space-y-8">
					<DealHeader
						deal={deal}
						isInterested={isInterested}
						onInterestToggle={handleInterestToggle}
					/>

					<FundingProgress deal={deal} />

					<KeyHighlights highlights={deal.highlights} />

					<DealTabs deal={deal} />
				</div>
			</div>
		</div>
	);
}
