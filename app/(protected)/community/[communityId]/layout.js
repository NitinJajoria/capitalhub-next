"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import CommunityNavbar from "@/components/CommunityDetailsPage/CommunityNavbar.jsx";
import Logo from "@/public/Images/Logo.png";

export default function CommunityDetailLayout({ children }) {
	return (
		<div className="min-h-screen bg-black text-white flex flex-col relative">
			{/* Fixed Navbar */}
			<div className="fixed top-0 left-0 right-0 z-50">
				<CommunityNavbar />
			</div>

			{/* Scrollable Content */}
			<div className="flex-1 overflow-y-auto pt-[80px]">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.3 }}
					className="p-8"
				>
					{children}
				</motion.div>
			</div>

			{/* Capital Hub Logo */}
			<div className="sticky bottom-5 flex justify-end mr-8 z-20">
				<Image
					src={Logo.src}
					alt="Capital Hub"
					width={250}
					height={100}
					className="h-10 w-auto object-cover"
					style={{ filter: "brightness(0.8)" }}
				/>
			</div>
		</div>
	);
}
