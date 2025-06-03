"use client";

import { useState } from "react";
import ProfileSidebar from "@/components/StartupSection/Profile/ProfileSidebar.jsx";
import AboutSection from "@/components/StartupSection/Profile/Sections/AboutSection.jsx";
import CompanySection from "@/components/StartupSection/Profile/Sections/CompanySection.jsx";
import ExperienceSection from "@/components/StartupSection/Profile/Sections/ExperienceSection.jsx";
import EducationSection from "@/components/StartupSection/Profile/Sections/EducationSection.jsx";
import EventsSection from "@/components/StartupSection/Profile/Sections/EventsSection.jsx";
import CommunitiesSection from "@/components/StartupSection/Profile/Sections/CommunitiesSection.jsx";
import ActivitySection from "@/components/StartupSection/Profile/Sections/ActivitySection.jsx";
import StartupsInvestedSection from "@/components/StartupSection/Profile/Sections/StartupsInvestedSection.jsx";
import ShareProfilePopup from "@/components/Popup/SocialSharePopup.jsx";
import ConnectPopup from "@/components/StartupSection/Profile/Popup/ConnectPopup.jsx";
import { useTheme } from "next-themes";

export default function ProfileLayout({ userData, profileType }) {
	const { theme } = useTheme();
	const [shareDialogOpen, setShareDialogOpen] = useState(false);
	const [connectDialogOpen, setConnectDialogOpen] = useState(false);
	const [activeSection, setActiveSection] = useState(null);

	const isPrivate = profileType === "private";
	const isInvestor = userData?.isInvestor === true;

	const scrollToSection = (sectionId) => {
		setActiveSection(sectionId);
		const section = document.getElementById(sectionId);
		if (section) {
			section.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<div className="flex flex-col md:flex-row gap-6 p-4 md:p-6 h-[calc(100dvh-65px)]">
			{/* Fixed Sidebar */}
			<div className="w-full md:w-80 lg:w-96 flex-shrink-0 h-full">
				<ProfileSidebar
					userData={userData}
					isPrivate={isPrivate}
					onShare={() => setShareDialogOpen(true)}
					onConnect={() => setConnectDialogOpen(true)}
					onScrollToSection={scrollToSection}
					activeSection={activeSection}
				/>
			</div>

			{/* Scrollable Main Content */}
			<div className="flex-1 overflow-y-auto space-y-6 pr-2">
				<AboutSection
					userData={userData}
					isPrivate={isPrivate}
					theme={theme}
					id="about"
				/>

				{userData?.events?.length > 0 && (
					<EventsSection
						events={userData.events}
						isPrivate={isPrivate}
						theme={theme}
						id="events"
					/>
				)}

				{userData?.communities?.length > 0 && (
					<CommunitiesSection
						communities={userData.communities}
						isPrivate={isPrivate}
						theme={theme}
						id="communities"
					/>
				)}

				<CompanySection
					companyData={userData?.startUp || userData?.investor}
					isPrivate={isPrivate}
					theme={theme}
					id="company"
				/>

				{userData?.recentExperience?.length > 0 && (
					<ExperienceSection
						experience={userData.recentExperience}
						isPrivate={isPrivate}
						theme={theme}
						id="experience"
					/>
				)}

				{userData?.recentEducation?.length > 0 && (
					<EducationSection
						education={userData.recentEducation}
						isPrivate={isPrivate}
						theme={theme}
						id="education"
					/>
				)}

				{userData?.posts?.length > 0 && (
					<ActivitySection
						posts={userData.posts}
						isPrivate={isPrivate}
						theme={theme}
						id="activity"
					/>
				)}

				{isInvestor && (
					<StartupsInvestedSection
						startups={userData.startupsInvested}
						isPrivate={isPrivate}
						theme={theme}
						id="startups"
					/>
				)}
			</div>

			<ShareProfilePopup
				url={typeof window !== "undefined" ? window.location.href : ""}
				isOpen={shareDialogOpen}
				setIsOpen={() => setShareDialogOpen(false)}
				// profileUrl={typeof window !== "undefined" ? window.location.href : ""}
				// userData={userData}
			/>

			<ConnectPopup
				open={connectDialogOpen}
				onClose={() => setConnectDialogOpen(false)}
				userData={userData}
			/>
		</div>
	);
}
