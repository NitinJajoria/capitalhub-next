"use client";

import { Navbar } from "@/components/Navbar/NavbarCommon.js";
import { useState } from "react";

export default function ChatsLayout({ children }) {
	const [sidebarExpanded, setSidebarExpanded] = useState(true);

	const handleMenuClick = () => {
		setSidebarExpanded(!sidebarExpanded);
	};

	return (
		<div className="min-h-screen">
			<Navbar onMenuClick={handleMenuClick} sidebarExpanded={sidebarExpanded} />
			<div className="h-[calc(100vh-64px)]">{children}</div>
		</div>
	);
}
