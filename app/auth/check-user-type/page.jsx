"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useAuthStore } from "@/store/authStore";

export default function CheckUserType() {
	const router = useRouter();
	const { data: session, status } = useSession();
	const { fetchAndSetUser, isLoading, error } = useAuthStore();

	useEffect(() => {
		const handleUserRedirection = async () => {
			if (status === "loading") return; // Still loading session
			
			if (!session?.user?.id) {
				// No session, redirect to login
				router.replace("/login");
				return;
			}

			try {
				// Fetch complete user data and populate store
				await fetchAndSetUser(session.user.id);
				
				// Get role from session (fallback to store if needed)
				const role = session.user.role || session.user.account?.role;
				let redirectPath;
				
				switch (role) {
					case "investor":
						redirectPath = "/investor/home";
						break;
					case "admin":
						redirectPath = "/admin/dashboard";
						break;
					case "startup":
					default:
						redirectPath = "/startup/home";
						break;
				}

				router.replace(redirectPath);
			} catch (err) {
				console.error("Error fetching user data:", err);
				// If there's an error, still try to redirect based on session role
				const role = session.user.role || session.user.account?.role || "startup";
				const fallbackPath = role === "investor" ? "/investor/home" : 
									 role === "admin" ? "/admin/dashboard" : "/startup/home";
				router.replace(fallbackPath);
			}
		};

		handleUserRedirection();
	}, [session, status, fetchAndSetUser, router]);

	if (error) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<p className="text-red-500 mb-4">Error loading user data: {error}</p>
					<button 
						onClick={() => router.replace("/login")}
						className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
					>
						Back to Login
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="text-center">
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
				<p>{isLoading ? "Loading user data..." : "Redirecting..."}</p>
			</div>
		</div>
	);
}
