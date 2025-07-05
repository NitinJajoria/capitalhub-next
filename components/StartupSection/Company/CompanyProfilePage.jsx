"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CompanyProfileTab from "@/components/StartupSection/Company/tabs/CompanyProfileTab.jsx";
import DocumentationTab from "@/components/StartupSection/Company/tabs/DocumentationTab.jsx";
import OnelinkProfileTab from "@/components/StartupSection/Company/tabs/OnelinkProfileTab.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function CompanyProfilePage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const [activeTab, setActiveTab] = useState("company-profile");

	return (
		<div className="container mx-auto py-6 px-4 md:px-6 lg:px-8 min-h-screen">
			<h1 className="text-3xl font-bold mb-6 text-center">
				Company Management
			</h1>

			<Tabs
				defaultValue="company-profile"
				className="w-full"
				onValueChange={setActiveTab}
			>
				<TabsList className="grid gap-2 md:gap-8 w-full max-w-3xl mx-auto grid-cols-2 md:grid-cols-3 mb-8 h-fit md:h-12 bg-[var(--background-primary)] rounded-xl px-6 p-4 md:p-0 md:rounded-full">
					<TabsTrigger
						value="company-profile"
						className={`mx-1 h-[40px] text-base cursor-pointer rounded-full ${
							activeTab === "company-profile"
								? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
								: `hover:bg-${highlightColor}-500/20`
						}`}
					>
						Company Profile
					</TabsTrigger>
					<TabsTrigger
						value="documentation"
						className={`mx-1 h-[40px] text-base cursor-pointer rounded-full ${
							activeTab === "documentation"
								? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
								: `hover:bg-${highlightColor}-500/20`
						}`}
					>
						Documentation
					</TabsTrigger>
					<TabsTrigger
						value="onelink-profile"
						className={`mx-1 h-[40px] text-base cursor-pointer rounded-full col-span-2 md:col-span-1 ${
							activeTab === "onelink-profile"
								? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
								: `hover:bg-${highlightColor}-500/20`
						}`}
					>
						Onelink Profile
					</TabsTrigger>
				</TabsList>

				<AnimatePresence mode="wait">
					<motion.div
						key={activeTab}
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						transition={{ duration: 0.2 }}
					>
						<TabsContent value="company-profile" className="mt-0">
							<CompanyProfileTab />
						</TabsContent>

						<TabsContent value="documentation" className="mt-0">
							<DocumentationTab />
						</TabsContent>

						<TabsContent value="onelink-profile" className="mt-0">
							<OnelinkProfileTab />
						</TabsContent>
					</motion.div>
				</AnimatePresence>
			</Tabs>
		</div>
	);
}
