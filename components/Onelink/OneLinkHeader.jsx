"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/Public/Images/thecapitalhub-logo.png";
import { ThemeToggleSidebar } from "@/components/Shared/ThemeToggle/ThemeToggleSidebar";

export function OneLinkHeader({ onMenuClick, isSidebarOpen }) {
	return (
		<motion.header
			initial={{ y: -20, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.4 }}
			className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-none bg-[#121212] px-4 shadow-sm"
		>
			<div className="flex items-center">
				{/* Mobile Menu Button */}
				<motion.button
					whileHover={{ scale: 1.1 }}
					whileTap={{ scale: 0.9 }}
					onClick={onMenuClick}
					className="lg:hidden w-8 h-8 cursor-pointer mr-4 text-white hover:text-lime-500 transition-colors"
					aria-label="Toggle menu"
				>
					{isSidebarOpen ? (
						<X className="w-6 h-6" />
					) : (
						<Menu className="w-6 h-6" />
					)}
				</motion.button>

				{/* Logo and Company Name */}
				<Link href="/" className="flex items-center gap-2">
					<motion.div
						whileHover={{ rotate: 10 }}
						transition={{ type: "spring", stiffness: 300 }}
					>
						<Image
							src={Logo || "/placeholder.svg"}
							width={45}
							height={45}
							alt="Capital Hub Logo"
							className="md:w-12 md:h-12 w-10 h-10"
						/>
					</motion.div>
					<span className="font-bold text-lg md:text-xl text-white">
						CAPITAL HUB
					</span>
				</Link>
			</div>

			{/* Theme Toggle */}
			<motion.div
				initial={{ opacity: 0, height: 0 }}
				animate={{ opacity: 1, height: "auto" }}
				exit={{ opacity: 0, height: 0 }}
				transition={{ duration: 0.3 }}
			>
				<ThemeToggleSidebar />
			</motion.div>
		</motion.header>
	);
}
