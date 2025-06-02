"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfileRedirect() {
	const router = useRouter();

	useEffect(() => {
		// Redirect to a default profile or profile selection page
		router.push("/profile/public/nitin-kumar");
	}, [router]);

	return (
		<div className="flex items-center justify-center min-h-screen">
			<div className="text-center">
				<h1 className="text-2xl font-bold mb-4">Redirecting to Profile...</h1>
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
			</div>
		</div>
	);
}
