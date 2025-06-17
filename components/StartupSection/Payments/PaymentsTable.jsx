"use client";

import { motion } from "framer-motion";
import { CreditCard, Smartphone, Building } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { usePayments } from "@/components/StartupSection/Payments/PaymentsProvider.jsx";

export default function PaymentsTable() {
	const { filteredPayments, loading, error } = usePayments();

	const getStatusBadge = (status) => {
		switch (status.toLowerCase()) {
			case "completed":
			case "success":
				return (
					<Badge className="bg-green-600 hover:bg-green-700">Success</Badge>
				);
			case "pending":
				return (
					<Badge className="bg-yellow-600 hover:bg-yellow-700">Pending</Badge>
				);
			case "failed":
				return <Badge className="bg-red-600 hover:bg-red-700">Failed</Badge>;
			default:
				return <Badge variant="secondary">{status}</Badge>;
		}
	};

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return date.toLocaleDateString() + " " + date.toLocaleTimeString();
	};

	const formatAmount = (amount) => {
		return new Intl.NumberFormat("en-IN", {
			style: "currency",
			currency: "INR",
		}).format(amount);
	};

	const getPaymentMethodDisplay = (paymentMethod) => {
		if (!paymentMethod) return "N/A";

		try {
			const methodObj =
				typeof paymentMethod === "string"
					? JSON.parse(paymentMethod)
					: paymentMethod;

			if (methodObj.card) {
				return (
					<div className="flex items-center gap-2">
						<CreditCard className="h-4 w-4 text-blue-400" />
						<div className="text-sm">
							<div className="font-medium">Card</div>
							<div className="text-gray-400">
								{methodObj.card.card_network} {methodObj.card.card_number}
							</div>
						</div>
					</div>
				);
			} else if (methodObj.upi) {
				return (
					<div className="flex items-center gap-2">
						<Smartphone className="h-4 w-4 text-green-400" />
						<div className="text-sm">
							<div className="font-medium">UPI</div>
							<div className="text-gray-400">{methodObj.upi.upi_id}</div>
						</div>
					</div>
				);
			} else if (methodObj.netbanking) {
				return (
					<div className="flex items-center gap-2">
						<Building className="h-4 w-4 text-purple-400" />
						<div className="text-sm">
							<div className="font-medium">Net Banking</div>
							<div className="text-gray-400">
								{methodObj.netbanking.bank_name}
							</div>
						</div>
					</div>
				);
			}
		} catch (error) {
			console.error("Error parsing payment method:", error);
		}

		return "N/A";
	};

	if (error) {
		return (
			<Card className="bg-[var(--background-primary)] border-white/20">
				<CardContent className="p-6">
					<div className="text-center text-red-400">{error}</div>
				</CardContent>
			</Card>
		);
	}

	return (
		<Card className="bg-[var(--background-primary)] border-white/20">
			<CardContent className="p-0">
				<div className="overflow-x-auto">
					<Table>
						<TableHeader>
							<TableRow className="border-white/20">
								<TableHead className="text-gray-400">User</TableHead>
								<TableHead className="text-gray-400">Service</TableHead>
								<TableHead className="text-gray-400">Amount</TableHead>
								<TableHead className="text-gray-400">Date</TableHead>
								<TableHead className="text-gray-400">Payment Method</TableHead>
								<TableHead className="text-gray-400">Status</TableHead>
								<TableHead className="text-gray-400">Order ID</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{filteredPayments.length === 0 ? (
								<TableRow>
									<TableCell
										colSpan={7}
										className="text-center py-8 text-gray-400"
									>
										No payment records found
									</TableCell>
								</TableRow>
							) : (
								filteredPayments.map((payment, index) => (
									<motion.tr
										key={payment._id}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ delay: index * 0.05 }}
										className="border-gray-800"
									>
										<TableCell>
											<div>
												<div className="font-medium">{payment.user_name}</div>
												<div className="text-sm text-gray-400">
													{payment.user_email}
												</div>
												<div className="text-sm text-gray-400">
													{payment.user_phone}
												</div>
											</div>
										</TableCell>
										<TableCell>
											<div>
												<div className="font-medium">
													{payment.service_name}
												</div>
												<div className="text-sm text-gray-400">
													{payment.service_type}
												</div>
												{payment.communityId && (
													<div className="text-sm text-gray-400">
														({payment.communityId.name})
													</div>
												)}
											</div>
										</TableCell>
										<TableCell className="font-medium">
											{formatAmount(payment.paymentAmount)}
										</TableCell>
										<TableCell className="text-sm">
											{formatDate(payment.paymentDate)}
										</TableCell>
										<TableCell>
											{getPaymentMethodDisplay(payment.paymentMethod)}
										</TableCell>
										<TableCell>
											{getStatusBadge(payment.paymentStatus)}
										</TableCell>
										<TableCell className="font-mono text-sm">
											{payment.paymentOrderId}
										</TableCell>
									</motion.tr>
								))
							)}
						</TableBody>
					</Table>
				</div>
			</CardContent>
		</Card>
	);
}
