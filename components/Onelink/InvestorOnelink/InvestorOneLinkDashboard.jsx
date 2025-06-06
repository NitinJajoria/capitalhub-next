"use client";

import { useState } from "react";
import { OneLinkHeader } from "@/components/Onelink/OneLinkHeader.jsx";
import { InvestorSidebar } from "@/components/Onelink/Sidebar/InvestorSidebar.jsx";
import InvestorProfile from "@/components/Onelink/InvestorOnelink/InvestorProfile.jsx";
import { StartupsInvested } from "@/components/Onelink/InvestorOnelink/StartupsInvested.jsx";
import { Philosophy } from "@/components/Onelink/InvestorOnelink/Philosophy.jsx";
import { Appointments } from "@/components/Onelink/InvestorOnelink/Appointments/Appointments.jsx";

export function InvestorOneLinkDashboard({ companyId, onelinkId }) {
	const [activeTab, setActiveTab] = useState("profile");
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const renderContent = () => {
		switch (activeTab) {
			case "profile":
				return <InvestorProfile />;
			case "startups":
				return <StartupsInvested />;
			case "philosophy":
				return <Philosophy />;
			case "appointments":
				return <Appointments />;
			default:
				return <InvestorProfile />;
		}
	};

	const handleTabChange = (tab) => {
		setActiveTab(tab);
		// Close sidebar on mobile after tab selection
		setIsSidebarOpen(false);
	};

	return (
		<div className="h-screen flex flex-col">
			<OneLinkHeader
				onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
				isSidebarOpen={isSidebarOpen}
			/>
			<div className="flex flex-1 overflow-hidden relative">
				{/* Desktop Sidebar */}
				<div className="hidden lg:block w-48 flex-shrink-0">
					<InvestorSidebar
						activeTab={activeTab}
						onTabChange={handleTabChange}
						isMobile={false}
					/>
				</div>

				{/* Mobile Drawer Overlay */}
				{isSidebarOpen && (
					<div
						className="lg:hidden fixed inset-0 bg-black/50 bg-opacity-50 z-20"
						onClick={() => setIsSidebarOpen(false)}
					/>
				)}

				{/* Mobile Drawer Sidebar */}
				<div
					className={`
					lg:hidden fixed left-0 top-16 bottom-0 w-64 z-50 transform transition-transform duration-300 ease-in-out
					${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
				`}
				>
					<InvestorSidebar
						activeTab={activeTab}
						onTabChange={handleTabChange}
						isMobile={true}
						onClose={() => setIsSidebarOpen(false)}
					/>
				</div>

				{/* Main Content */}
				<main className="flex-1 overflow-y-scroll hide-scrollbar">
					{renderContent()}
				</main>
			</div>
		</div>
	);
}
