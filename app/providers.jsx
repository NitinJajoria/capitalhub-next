"use client";

import { Provider } from "react-redux";
import { store, persistor } from "@/redux/store.js";
import { PersistGate } from "redux-persist/integration/react";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { ThemeProvider } from "@/components/Shared/ThemeProvider/ThemeProvider";
import { Toaster } from "react-hot-toast";

export function AppProviders({ children }) {
	return (
		<Provider store={store}>
			<PersistGate loading={null} persistor={persistor}>
				<GoogleOAuthProvider
					clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
				>
					<ThemeProvider>
						<main className="grow">{children}</main>
						<Toaster />
					</ThemeProvider>
				</GoogleOAuthProvider>
			</PersistGate>
		</Provider>
	);
}
