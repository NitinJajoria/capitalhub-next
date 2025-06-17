"use client";

import { createContext, useContext, useState, useEffect } from "react";

const PaymentsContext = createContext(undefined);

// Dummy data
const dummyPayments = [
	{
		_id: "1",
		user_name: "John Doe",
		user_email: "john@example.com",
		user_phone: "+91 9876543210",
		service_name: "Community Subscription",
		service_type: "Subscription",
		paymentAmount: 497,
		paymentDate: "2024-01-15T10:30:00Z",
		paymentMethod: {
			card: {
				card_network: "Visa",
				card_number: "**** 1234",
				card_bank_name: "HDFC Bank",
			},
		},
		paymentStatus: "success",
		paymentOrderId: "ORDER_123456",
		communityId: { name: "Hustler's Club" },
	},
	{
		_id: "2",
		user_name: "Jane Smith",
		user_email: "jane@example.com",
		user_phone: "+91 8765432109",
		service_name: "Priority DM",
		service_type: "Service",
		paymentAmount: 200,
		paymentDate: "2024-01-14T15:45:00Z",
		paymentMethod: {
			upi: {
				upi_id: "jane@paytm",
			},
		},
		paymentStatus: "pending",
		paymentOrderId: "ORDER_123457",
	},
	{
		_id: "3",
		user_name: "Mike Johnson",
		user_email: "mike@example.com",
		user_phone: "+91 7654321098",
		service_name: "1:1 Meeting",
		service_type: "Meeting",
		paymentAmount: 500,
		paymentDate: "2024-01-13T09:20:00Z",
		paymentMethod: {
			netbanking: {
				bank_name: "SBI",
			},
		},
		paymentStatus: "failed",
		paymentOrderId: "ORDER_123458",
	},
];

export function PaymentsProvider({ children }) {
	const [payments, setPayments] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedFilter, setSelectedFilter] = useState("all");

	const fetchPayments = async () => {
		setLoading(true);
		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1000));
			setPayments(dummyPayments);
			setError(null);
		} catch (err) {
			setError("Failed to fetch payments. Please try again later.");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchPayments();
	}, []);

	const filteredPayments = payments.filter((payment) => {
		const matchesSearch =
			payment.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			payment.user_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			payment.user_phone?.includes(searchTerm) ||
			payment.service_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			payment.paymentOrderId?.toLowerCase().includes(searchTerm.toLowerCase());

		if (selectedFilter === "all") return matchesSearch;
		return (
			matchesSearch &&
			payment.paymentStatus.toLowerCase() === selectedFilter.toLowerCase()
		);
	});

	const refreshPayments = () => {
		fetchPayments();
	};

	return (
		<PaymentsContext.Provider
			value={{
				payments,
				loading,
				error,
				searchTerm,
				setSearchTerm,
				selectedFilter,
				setSelectedFilter,
				filteredPayments,
				refreshPayments,
			}}
		>
			{children}
		</PaymentsContext.Provider>
	);
}

export function usePayments() {
	const context = useContext(PaymentsContext);
	if (context === undefined) {
		throw new Error("usePayments must be used within a PaymentsProvider");
	}
	return context;
}
