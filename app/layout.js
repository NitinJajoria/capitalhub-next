"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/features/store";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ThemeProvider } from "@/components/Shared/ThemeProvider/ThemeProvider";
import { Toaster } from "react-hot-toast";
// import LocomotiveScroll from "locomotive-scroll";
import "./globals.css";

export default function RootLayout({ children }) {
	// useEffect(() => {
	// 	const locomotiveScroll = new LocomotiveScroll();
	// }, []);

	return (
		<html lang="en">
			<body className="min-h-screen flex flex-col">
				<Provider store={store}>
					<GoogleOAuthProvider
						clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
					>
						<ThemeProvider>
							<main className="grow">{children}</main>
							<Toaster />
						</ThemeProvider>
					</GoogleOAuthProvider>
				</Provider>
			</body>
		</html>
	);
}
