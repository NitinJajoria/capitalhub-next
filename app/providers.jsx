"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { ThemeProvider } from "@/components/Shared/ThemeProvider/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SessionProvider } from "next-auth/react";

export function AppProviders({ children }) {
	const [queryClient] = useState(() => new QueryClient());

	return (
		<QueryClientProvider client={queryClient}>
			<SessionProvider>
				<GoogleOAuthProvider
					clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
				>
					<ThemeProvider>
						<main className="grow">{children}</main>
						<Toaster />
					</ThemeProvider>
				</GoogleOAuthProvider>
			</SessionProvider>
		</QueryClientProvider>
	);
}
