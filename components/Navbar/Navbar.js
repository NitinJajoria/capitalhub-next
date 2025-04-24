// "use client";

// import { useState } from "react";
// import { usePathname } from "next/navigation";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Menu, X } from "lucide-react";
// import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
// import Logo from "@/Public/Images/thecapitalhub-logo.png";

// const navItems = [
// 	{ name: "Home", href: "/" },
// 	{ name: "Investor", href: "/investor" },
// 	{ name: "Startup", href: "/startup" },
// 	// { name: "Services", href: "/services" },
// 	{ name: "About Us", href: "/about" },
// 	{ name: "Contact Us", href: "/contactus" },
// ];

// export default function Navbar() {
// 	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
// 	const pathname = usePathname();

// 	const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

// 	return (
// 		<nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xs">
// 			<div className="mx-auto px-4 py-4 flex justify-between items-center">
// 				{/* Logo */}
// 				<Link href="/" className="flex items-center gap-2">
// 					<motion.div
// 						whileHover={{ rotate: 10 }}
// 						transition={{ type: "spring", stiffness: 300 }}
// 					>
// 						<Image
// 							src={Logo || "/placeholder.svg"}
// 							alt="bar"
// 							className="w-12"
// 						/>
// 					</motion.div>
// 					<span className="font-bold text-xl text-white">CAPITAL HUB</span>
// 				</Link>

// 				{/* Desktop Navigation */}
// 				<div className="hidden md:flex items-center bg-[#1A1A1A] rounded-full px-6 py-2 space-x-6 text-white">
// 					{navItems.map((item) => (
// 						<Link
// 							key={item.name}
// 							href={item.href}
// 							className={`text-sm transition-colors ${
// 								pathname === item.href
// 									? "text-[#FD5901] font-bold"
// 									: "hover:text-[#FD5901]/70"
// 							}`}
// 						>
// 							{item.name}
// 						</Link>
// 					))}
// 				</div>

// 				{/* Theme Toggle and Login Button */}
// 				<div className="hidden md:flex items-center gap-4">
// 					<ThemeToggle />
// 					<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
// 						{loggedInUser ? (
// 							<Link
// 								href="/manage-profile"
// 								className="bg-[#111111] text-white text-sm px-6 py-2 rounded-full border border-[#FD5901] transition-colors"
// 							>
// 								{loggedInUser.firstName + " " + loggedInUser.lastName}
// 							</Link>
// 						) : (
// 							<Link
// 								href="/login"
// 								className="bg-[#111111] text-white text-sm px-6 py-2 rounded-full border border-[#FD5901] transition-colors"
// 							>
// 								Login
// 							</Link>
// 						)}
// 					</motion.div>
// 				</div>

// 				{/* Mobile Menu Toggle */}
// 				<div className="md:hidden flex items-center gap-4">
// 					<ThemeToggle />
// 					<button
// 						className="text-white"
// 						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
// 					>
// 						{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
// 					</button>
// 				</div>
// 			</div>

// 			{/* Mobile Navigation */}
// 			{mobileMenuOpen && (
// 				<motion.div
// 					className="md:hidden absolute top-full left-0 right-0 bg-black z-50 border-t border-gray-800"
// 					initial={{ opacity: 0, y: -20 }}
// 					animate={{ opacity: 1, y: 0 }}
// 					exit={{ opacity: 0, y: -20 }}
// 					transition={{ duration: 0.2 }}
// 				>
// 					<div className="container mx-auto py-4 px-4 flex flex-col gap-4">
// 						{navItems.map((item) => (
// 							<Link
// 								key={item.name}
// 								href={item.href}
// 								className="text-white hover:text-[#FD5901] transition-colors"
// 								onClick={() => setMobileMenuOpen(false)}
// 							>
// 								{item.name}
// 							</Link>
// 						))}
// 						<Link
// 							href="/login"
// 							className="bg-[#FD5901] text-white text-center px-6 py-2 rounded-full transition-colors mt-2"
// 							onClick={() => setMobileMenuOpen(false)}
// 						>
// 							Login
// 						</Link>
// 					</div>
// 				</motion.div>
// 			)}
// 		</nav>
// 	);
// }

"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import Logo from "@/Public/Images/thecapitalhub-logo.png";

const navItems = [
	{ name: "Home", href: "/" },
	{ name: "Investor", href: "/investor" },
	{ name: "Startup", href: "/startup" },
	// { name: "Services", href: "/services" },
	{ name: "About Us", href: "/about" },
	{ name: "Contact Us", href: "/contactus" },
];

export default function Navbar() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [loggedInUser, setLoggedInUser] = useState(null);
	const pathname = usePathname();

	// Safe localStorage access with useEffect
	useEffect(() => {
		const user = localStorage.getItem("loggedInUser");
		if (user) {
			setLoggedInUser(JSON.parse(user));
		}
	}, []);

	return (
		<nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xs">
			<div className="mx-auto px-4 py-4 flex justify-between items-center">
				{/* Logo */}
				<Link href="/" className="flex items-center gap-2">
					<motion.div
						whileHover={{ rotate: 10 }}
						transition={{ type: "spring", stiffness: 300 }}
					>
						<Image
							src={Logo || "/placeholder.svg"}
							alt="bar"
							className="w-12"
						/>
					</motion.div>
					<span className="font-bold text-xl text-white">CAPITAL HUB</span>
				</Link>

				{/* Desktop Navigation - Only visible on large screens (1024px+) */}
				<div className="hidden lg:flex items-center bg-[#1A1A1A] rounded-full px-6 py-2 space-x-6 text-white">
					{navItems.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className={`text-sm transition-colors ${
								pathname === item.href
									? "text-[#FD5901] font-bold"
									: "hover:text-[#FD5901]/70"
							}`}
						>
							{item.name}
						</Link>
					))}
				</div>

				{/* Tablet Navigation - Condensed for medium screens (768px-1024px) */}
				<div className="hidden md:flex lg:hidden items-center bg-[#1A1A1A] rounded-full px-4 py-2 space-x-3 text-white">
					{navItems.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className={`text-xs transition-colors ${
								pathname === item.href
									? "text-[#FD5901] font-bold"
									: "hover:text-[#FD5901]/70"
							}`}
						>
							{item.name}
						</Link>
					))}
				</div>

				{/* Theme Toggle and Login Button */}
				<div className="hidden md:flex items-center gap-2 lg:gap-4">
					<ThemeToggle />
					<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
						{loggedInUser ? (
							<Link
								href="/manage-profile"
								className="bg-[#111111] text-white text-xs lg:text-sm px-3 lg:px-6 py-2 rounded-full border border-[#FD5901] transition-colors whitespace-nowrap overflow-hidden text-ellipsis max-w-32"
							>
								{loggedInUser.firstName + " " + loggedInUser.lastName}
							</Link>
						) : (
							<Link
								href="/login"
								className="bg-[#111111] text-white text-xs lg:text-sm px-3 lg:px-6 py-2 rounded-full border border-[#FD5901] transition-colors"
							>
								Login
							</Link>
						)}
					</motion.div>
				</div>

				{/* Mobile Menu Toggle */}
				<div className="md:hidden flex items-center gap-4">
					<ThemeToggle />
					<button
						className="text-white"
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					>
						{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>
			</div>

			{/* Mobile Navigation */}
			{mobileMenuOpen && (
				<motion.div
					className="md:hidden absolute top-full left-0 right-0 bg-black z-50 border-t border-gray-800"
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.2 }}
				>
					<div className="container mx-auto py-4 px-4 flex flex-col gap-4">
						{navItems.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className="text-white hover:text-[#FD5901] transition-colors"
								onClick={() => setMobileMenuOpen(false)}
							>
								{item.name}
							</Link>
						))}
						<Link
							href="/login"
							className="bg-[#FD5901] text-white text-center px-6 py-2 rounded-full transition-colors mt-2"
							onClick={() => setMobileMenuOpen(false)}
						>
							Login
						</Link>
					</div>
				</motion.div>
			)}
		</nav>
	);
}
