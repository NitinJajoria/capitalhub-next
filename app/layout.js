"use client";

import { AppProviders } from "@/app/providers.jsx";
import "./globals.css";

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body className="min-h-screen flex flex-col">
				<AppProviders>{children}</AppProviders>
			</body>
		</html>
	);
}
