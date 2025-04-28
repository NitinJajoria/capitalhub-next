// "use client";

// import { useState, useEffect } from "react";
// import { Sidebar } from "@/components/Sidebar/Sidebar";
// import { Navbar } from "@/components/Navbar/NavbarCommon";
// import { cn } from "@/lib/utils";

// export function StartupLayout({ children }) {
// 	const [isMobile, setIsMobile] = useState(false);
// 	const [sidebarExpanded, setSidebarExpanded] = useState(false);
// 	const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

// 	useEffect(() => {
// 		const checkMobile = () => {
// 			setIsMobile(window.innerWidth < 768);
// 		};

// 		checkMobile();
// 		window.addEventListener("resize", checkMobile);

// 		return () => {
// 			window.removeEventListener("resize", checkMobile);
// 		};
// 	}, []);

// 	const toggleMobileSidebar = () => {
// 		if (isMobile) {
// 			setMobileSidebarOpen(!mobileSidebarOpen);
// 		} else {
// 			setSidebarExpanded(!sidebarExpanded);
// 		}
// 	};

// 	const handleSidebarHoverChange = (isHovered) => {
// 		if (!isMobile && !mobileSidebarOpen) {
// 			setSidebarExpanded(isHovered);
// 		}
// 	};

// 	const sidebarWidth = sidebarExpanded || mobileSidebarOpen ? 180 : 65;

// 	return (
// 		<div className="flex min-h-screen flex-col">
// 			<Navbar
// 				onMenuClick={toggleMobileSidebar}
// 				sidebarExpanded={sidebarExpanded}
// 			/>

// 			<div className="flex flex-1 flex-col transition-all duration-300 ease-in-out">
// 				<Sidebar
// 					className={cn(
// 						"z-50",
// 						isMobile &&
// 							(mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"),
// 						"md:translate-x-0"
// 					)}
// 					isExpanded={isMobile ? mobileSidebarOpen : sidebarExpanded}
// 					onHoverChange={handleSidebarHoverChange}
// 				/>

// 				<main
// 					className={cn(
// 						"flex-1 p-4 md:p-6 transition-all duration-300 ease-in-out",
// 						isMobile ? "" : `ml-[${sidebarWidth}px]`
// 					)}
// 					style={{ marginLeft: isMobile ? 0 : `${sidebarWidth}px` }}
// 				>
// 					{children}
// 				</main>
// 			</div>
// 		</div>
// 	);
// }

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/Sidebar/Sidebar";
import { Navbar } from "@/components/Navbar/NavbarCommon";
import { cn } from "@/lib/utils";

export function StartupLayout({ children }) {
	const [isMobile, setIsMobile] = useState(false);
	const [sidebarExpanded, setSidebarExpanded] = useState(false);
	const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth < 768);
			if (window.innerWidth < 768) {
				setSidebarExpanded(false);
			}
		};

		checkMobile();
		window.addEventListener("resize", checkMobile);

		return () => {
			window.removeEventListener("resize", checkMobile);
		};
	}, []);

	const toggleMobileSidebar = () => {
		if (isMobile) {
			setMobileSidebarOpen(!mobileSidebarOpen);
		} else {
			setSidebarExpanded(!sidebarExpanded);
		}
	};

	const handleSidebarHoverChange = (isHovered) => {
		if (!isMobile) {
			setSidebarExpanded(isHovered);
		}
	};

	const sidebarWidth = sidebarExpanded || mobileSidebarOpen ? 180 : 65;

	return (
		<div className="flex min-h-screen flex-col">
			<Navbar
				onMenuClick={toggleMobileSidebar}
				sidebarExpanded={sidebarExpanded}
			/>

			<div className="flex">
				<Sidebar
					className={cn(
						"z-50",
						isMobile &&
							(mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"),
						"md:translate-x-0"
					)}
					isExpanded={isMobile ? mobileSidebarOpen : sidebarExpanded}
					onHoverChange={handleSidebarHoverChange}
				/>

				<motion.main
					className=""
					animate={{
						marginLeft: isMobile ? 0 : `${sidebarWidth}px`,
					}}
					transition={{
						duration: 0.3,
						type: "spring",
						stiffness: 300,
						damping: 30,
					}}
				>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3, duration: 0.5 }}
					>
						{children}
					</motion.div>
				</motion.main>
			</div>
		</div>
	);
}
