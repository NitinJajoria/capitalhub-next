"use client";

import { useState } from "react";
import { OneLinkHeader } from "@/components/Onelink/OneLinkHeader.jsx";
import { StartupSidebar } from "@/components/Onelink/Sidebar/startupSidebar.jsx";

import Profile from "@/components/Onelink/StartupOnelink/Profile.jsx";
import Company from "@/components/Onelink/StartupOnelink/Company.jsx";
import Documents from "@/components/Onelink/StartupOnelink/Documents.jsx";
import Updates from "@/components/Onelink/StartupOnelink/Updates.jsx";
import PitchRecordings from "@/components/Onelink/StartupOnelink/PitchRecordings.jsx";
import PitchDays from "@/components/Onelink/StartupOnelink/PitchDays.jsx";
import Invest from "@/components/Onelink/StartupOnelink/Invest.jsx";

export function StartupOneLinkDashboard({ companyId, onelinkId }) {
	const [activeTab, setActiveTab] = useState("profile");
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const renderContent = () => {
		switch (activeTab) {
			case "company":
				return <Company />;
			case "updates":
				return <Updates />;
			case "documents":
				return <Documents />;
			case "pitch-recordings":
				return <PitchRecordings />;
			case "pitch-days":
				return <PitchDays />;
			case "invest":
				return <Invest />;
			default:
				return <Profile />;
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
					<StartupSidebar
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
					<StartupSidebar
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
