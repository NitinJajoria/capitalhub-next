"use client";
import { motion } from "framer-motion";
import PageHeader from "@/components/InvestorSection/My-Startups/PageHeader.jsx";
import InvestmentsSection from "@/components/InvestorSection/My-Startups/InvestmentsSection.jsx";
import InterestsSection from "@/components/InvestorSection/My-Startups/InterestsSection.jsx";
import PastInvestmentsSection from "@/components/InvestorSection/My-Startups/PastInvestmentsSection.jsx";
import { useUserData } from "@/hooks/useUserData.js";

export default function MyStartupsPage() {
	const {
		investments,
		interests,
		pastInvestments,
		setInvestments,
		setInterests,
		setPastInvestments,
		isLoading,
	} = useUserData();

	return (
		<div className="max-w-[calc(100vw-65px)] min-h-screen">
			<div className="p-8">
				<PageHeader />

				<div className="space-y-8">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
					>
						<InvestmentsSection
							investments={investments}
							setInvestments={setInvestments}
							isLoading={isLoading}
						/>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.2 }}
					>
						<InterestsSection
							interests={interests}
							setInterests={setInterests}
							isLoading={isLoading}
						/>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: 0.4 }}
					>
						<PastInvestmentsSection
							pastInvestments={pastInvestments}
							setPastInvestments={setPastInvestments}
							isLoading={isLoading}
						/>
					</motion.div>
				</div>
			</div>
		</div>
	);
}
