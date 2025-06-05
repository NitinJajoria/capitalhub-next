"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { SecretKeyForm } from "@/components/Onelink/SecretKeyForm.jsx";
import { InvestorOneLinkDashboard } from "@/components/Onelink/InvestorOnelink/InvestorOneLinkDashboard.jsx";

export default function OneLinkPage() {
	const params = useParams();
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		// Check if user is already authenticated for this onelink
		const authKey = localStorage.getItem(`onelink_auth_${params.onelinkId}`);
		if (authKey) {
			setIsAuthenticated(true);
		}
		setIsLoading(false);
	}, [params.onelinkId]);

	const handleSecretKeySubmit = (secretKey) => {
		// In a real app, you'd validate this against your backend
		// For demo purposes, we'll accept any non-empty key
		if (secretKey.trim()) {
			localStorage.setItem(`onelink_auth_${params.onelinkId}`, "true");
			setIsAuthenticated(true);
		}
	};

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-lime-500"></div>
			</div>
		);
	}

	if (!isAuthenticated) {
		return <SecretKeyForm isInvestor={true} onSubmit={handleSecretKeySubmit} />;
	}

	return (
		<InvestorOneLinkDashboard
			companyId={params.companyId}
			onelinkId={params.onelinkId}
		/>
	);
}
