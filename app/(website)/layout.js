// "use client";

// import { GoogleOAuthProvider } from "@react-oauth/google";
// import { ThemeProvider } from "@/components/Shared/ThemeProvider/ThemeProvider";
// // import LocomotiveScroll from "locomotive-scroll";
// import Navbar from "@/components/Navbar/Navbar";
// import Footer from "@/components/Footer/Footer";
// import "../globals.css";

// export default function Layout({ children }) {
// 	// useEffect(() => {
// 	// 	const locomotiveScroll = new LocomotiveScroll();
// 	// }, []);

// 	return (
// 		<GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
// 			<ThemeProvider>
// 				<div className="flex flex-col min-h-screen">
// 					<div className="fixed top-0 left-0 right-0 z-50 h-20">
// 						<Navbar />
// 					</div>
// 					<main className="grow">{children}</main> <Footer />
// 				</div>
// 			</ThemeProvider>
// 		</GoogleOAuthProvider>
// 	);
// }

"use client";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { ThemeProvider } from "@/components/Shared/ThemeProvider/ThemeProvider";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { usePathname } from "next/navigation";
import "../globals.css";

export default function Layout({ children }) {
	const pathname = usePathname();

	// Hide Navbar & Footer on these routes
	const authRoutes = ["/login", "/signup", "/signup/onboarding"];
	const hideLayout = authRoutes.includes(pathname);

	return (
		<GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
			<ThemeProvider>
				<div className="flex flex-col min-h-screen">
					{/* Navbar */}
					{!hideLayout && (
						<div className="fixed top-0 left-0 right-0 z-50 h-20">
							<Navbar />
						</div>
					)}

					<main className="grow">{children}</main>

					{/* Footer */}
					{!hideLayout && <Footer />}
				</div>
			</ThemeProvider>
		</GoogleOAuthProvider>
	);
}
