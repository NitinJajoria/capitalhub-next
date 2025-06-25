"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePayments } from "@/components/StartupSection/Payments/PaymentsProvider.jsx";

export default function PaymentsHeader() {
	const { refreshPayments, loading } = usePayments();

	return (
		<div className="flex items-center justify-between">
			<h1 className="text-3xl font-bold">Payment Transactions</h1>
			<Button
				variant="outline"
				onClick={refreshPayments}
				disabled={loading}
				className="bg-[var(--background-primary)] border-white/20 hover:bg-[var(--background-secondary)] cursor-pointer"
			>
				<RefreshCw
					className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`}
				/>
				Refresh
			</Button>
		</div>
	);
}
