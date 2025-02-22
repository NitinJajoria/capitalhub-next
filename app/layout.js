"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/index.scss";
// import "./globals.css"
import "../styles/custom-bootstrap.scss";
import "@/styles/App.scss"

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Provider } from "react-redux";
import { store } from "../store/features/store";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </GoogleOAuthProvider>
        </Provider>
      </body>
    </html>
  );
}
