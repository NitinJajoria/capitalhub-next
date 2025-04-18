"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/features/store";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ThemeProvider } from "@/components/ThemeProvider/ThemeProvider";
import LocomotiveScroll from "locomotive-scroll";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
	useEffect(() => {
		const locomotiveScroll = new LocomotiveScroll();
	}, []);

	return (
		<html lang="en" className="dark">
			<body className="min-h-screen flex flex-col">
				<Provider store={store}>
					<GoogleOAuthProvider
						clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
					>
						<ThemeProvider>
							<div className="fixed top-0 left-0 right-0 z-50 h-20">
								<Navbar />
							</div>
							<main className="flex-grow">{children}</main>
							<Footer />
						</ThemeProvider>
					</GoogleOAuthProvider>
				</Provider>
			</body>
		</html>
	);
}
