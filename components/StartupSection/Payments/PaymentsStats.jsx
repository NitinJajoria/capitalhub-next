"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePayments } from "@/components/StartupSection/Payments/PaymentsProvider.jsx";

export default function PaymentsStats() {
	const { payments } = usePayments();

	const totalTransactions = payments.length;
	const successfulPayments = payments.filter(
		(p) => p.paymentStatus.toLowerCase() === "success"
	).length;
	const totalRevenue = payments
		.filter((p) => p.paymentStatus.toLowerCase() === "success")
		.reduce((sum, p) => sum + p.paymentAmount, 0);

	const formatAmount = (amount) => {
		return new Intl.NumberFormat("en-IN", {
			style: "currency",
			currency: "INR",
		}).format(amount);
	};

	const stats = [
		{
			title: "Total Transactions",
			value: totalTransactions.toString(),
			color: "text-blue-400",
		},
		{
			title: "Successful Payments",
			value: successfulPayments.toString(),
			color: "text-green-400",
		},
		{
			title: "Total Revenue",
			value: formatAmount(totalRevenue),
			color: "text-white",
		},
	];

	return (
		<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
			{stats.map((stat, index) => (
				<motion.div
					key={stat.title}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: index * 0.1 }}
				>
					<Card className="bg-[var(--background-primary)] border-white/20">
						<CardHeader className="pb-2">
							<CardTitle className="text-sm font-medium text-gray-400">
								{stat.title}
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className={`text-2xl font-bold ${stat.color}`}>
								{stat.value}
							</div>
						</CardContent>
					</Card>
				</motion.div>
			))}
		</div>
	);
}
