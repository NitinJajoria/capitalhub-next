"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
	CheckCheck,
	Check,
	User,
	Building,
	FileText,
	Folders,
	Mic,
	Newspaper,
	CircleDollarSign,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import profilePic from "@/public/Images/avatars/Avatar1.jpg";

const sidebarItems = [
	{ id: "profile", label: "Startup Profile", icon: User },
	{ id: "company", label: "Company", icon: Building },
	{ id: "updates", label: "Updates", icon: FileText },
	{ id: "documents", label: "Documents", icon: Folders },
	{ id: "pitch-recordings", label: "Pitch Recordings", icon: Mic },
	{ id: "pitch-days", label: "Pitch Days", icon: Newspaper },
	{ id: "invest", label: "Invest", icon: CircleDollarSign },
];

export function StartupSidebar({ activeTab, onTabChange, isMobile = false }) {
	const sidebarVariants = {
		hidden: { x: -300, opacity: 0 },
		visible: {
			x: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 300, damping: 30 },
		},
	};

	return (
		<motion.div
			className={cn(
				"h-full bg-[#121212] text-white flex flex-col shadow-lg",
				isMobile && "w-64"
			)}
			variants={isMobile ? sidebarVariants : undefined}
			initial={isMobile ? "hidden" : undefined}
			animate={isMobile ? "visible" : undefined}
		>
			{/* Profile Section */}
			<div className={cn("p-4 border-b border-white/20", isMobile && "pt-2")}>
				<div className="flex flex-col items-center text-center space-y-3">
					<div className="relative">
						<motion.div
							whileHover={{ scale: 1.05 }}
							transition={{ duration: 0.2 }}
						>
							<Avatar
								className={cn(
									"h-16 w-16 border-2 border-yellow-500 rounded-full"
								)}
							>
								<AvatarImage
									src={profilePic.src}
									alt="Profile"
									className="object-cover"
								/>
								<AvatarFallback className="bg-orange-500">NK</AvatarFallback>
							</Avatar>
						</motion.div>
						<div className="absolute bottom-0 right-0 bg-yellow-500 rounded-full p-0.5">
							<Check className="w-4 h-4" />
						</div>
					</div>
					<AnimatePresence>
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							exit={{ opacity: 0, height: 0 }}
							transition={{ duration: 0.3 }}
							className="flex flex-col text-center"
						>
							<div className="flex items-center gap-1">
								<span className="font-semibold text-yellow-500">
									Nitin Kumar
								</span>
								<CheckCheck className="w-4 h-4 text-[#FFD700]" />
							</div>
							<span className="text-xs text-gray-400">nitin.kumar</span>
						</motion.div>
					</AnimatePresence>
				</div>
			</div>

			{/* Navigation Items */}
			<nav className="flex-1 py-4 overflow-y-auto">
				<div className="space-y-1 px-2">
					{sidebarItems.map((item, index) => (
						<motion.button
							key={item.id}
							onClick={() => onTabChange(item.id)}
							className={cn(
								"w-full flex items-center gap-3 px-3 py-3 lg:px-4 text-left text-sm font-medium transition-all duration-200 rounded-lg",
								activeTab === item.id
									? "bg-orange-500 text-black shadow-md"
									: "text-gray-300 hover:bg-orange-500/20 hover:text-white"
							)}
							whileHover={{ x: isMobile ? 0 : 4, scale: isMobile ? 1.02 : 1 }}
							whileTap={{ scale: 0.98 }}
							transition={{ duration: 0.2 }}
							initial={{ opacity: 0, y: 20 }}
							animate={{
								opacity: 1,
								y: 0,
								transition: { delay: index * 0.1 },
							}}
						>
							<item.icon className="h-5 w-5 flex-shrink-0" />
							<span className="truncate">{item.label}</span>
						</motion.button>
					))}
				</div>
			</nav>

			{/* Footer */}
			<div className="p-4 border-t border-white/20">
				<p className="text-xs text-gray-500 text-center">Capital Hub © 2025</p>
			</div>
		</motion.div>
	);
}
