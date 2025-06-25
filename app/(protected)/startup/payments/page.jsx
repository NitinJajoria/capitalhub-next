"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import PaymentsHeader from "@/components/StartupSection/Payments/PaymentsHeader.jsx";
import PaymentsStats from "@/components/StartupSection/Payments/PaymentsStats.jsx";
import PaymentsTable from "@/components/StartupSection/Payments/PaymentsTable.jsx";
import PaymentsFilters from "@/components/StartupSection/Payments/PaymentsFilters.jsx";
import { PaymentsProvider } from "@/components/StartupSection/Payments/PaymentsProvider.jsx";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";

export default function PaymentsPage() {
	return (
		<div className="min-h-[calc(100vh-64px)]">
			<div className="p-8">
				<PaymentsProvider>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="space-y-6"
					>
						<PaymentsHeader />

						<PaymentsFilters />

						<Suspense fallback={<LoadingSpinner />}>
							<PaymentsStats />
						</Suspense>

						<Suspense fallback={<LoadingSpinner />}>
							<PaymentsTable />
						</Suspense>
					</motion.div>
				</PaymentsProvider>
			</div>
		</div>
	);
}
