// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Input } from "@/components/ui/input";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Bell, Menu, Search, MessageCircleMore } from "lucide-react";
// import Logo from "@/Public/Images/thecapitalhub-logo.png";
// import User from "@/Public/Images/avatars/Avatar1.jpg";

// export function Navbar({ onMenuClick, sidebarExpanded }) {
// 	const [searchFocused, setSearchFocused] = useState(false);

// 	return (
// 		<header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-none bg-[#121212] px-4">
// 			{/* bg-black/50 backdrop-blur-xs  */}
// 			<div className="flex items-center gap-4">
// 				<Menu
// 					className="md:hidden w-8 h-8 cursor-pointer"
// 					onClick={onMenuClick}
// 				/>

// 				<Link href="/" className="flex items-center gap-2">
// 					<motion.div
// 						whileHover={{ rotate: 10 }}
// 						transition={{ type: "spring", stiffness: 300 }}
// 					>
// 						<Image
// 							src={Logo || "/placeholder.svg"}
// 							alt="bar"
// 							className="w-10"
// 						/>
// 					</motion.div>
// 				</Link>

// 				<div className="hidden md:block relative">
// 					<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
// 					<Input
// 						type="search"
// 						placeholder="Type to search"
// 						className="w-64 pl-8 border-none bg-[#242427] text-white"
// 						onFocus={() => setSearchFocused(true)}
// 						onBlur={() => setSearchFocused(false)}
// 					/>
// 				</div>
// 			</div>

// 			<div className="flex items-center gap-5">
// 				<Search className="h-8 w-8 md:hidden cursor-pointer" />

// 				<div className="relative cursor-pointer">
// 					<Bell className="h-8 w-8" />
// 					<span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs">
// 						5
// 					</span>
// 				</div>

// 				<MessageCircleMore className="h-8 w-8 cursor-pointer" />

// 				<Avatar className="h-8 w-8 border cursor-pointer">
// 					<AvatarImage src={User.src} />
// 					<AvatarFallback>U</AvatarFallback>
// 				</Avatar>
// 			</div>
// 		</header>
// 	);
// }

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Menu, Search, MessageCircleMore, X } from "lucide-react";
import Logo from "@/Public/Images/thecapitalhub-logo.png";
import User from "@/Public/Images/avatars/Avatar1.jpg";

export function Navbar({ onMenuClick, sidebarExpanded }) {
	const [searchFocused, setSearchFocused] = useState(false);
	const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

	const toggleMobileSearch = () => {
		setMobileSearchOpen(!mobileSearchOpen);
	};

	return (
		<>
			<motion.header
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.4 }}
				className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-none bg-[#121212] px-4"
			>
				{/* Logo and main elements */}
				<div className="flex items-center gap-4">
					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Menu
							className="md:hidden w-8 h-8 cursor-pointer"
							onClick={onMenuClick}
						/>
					</motion.div>

					<Link href="/" className="flex items-center gap-2">
						<motion.div
							whileHover={{ rotate: 10 }}
							transition={{ type: "spring", stiffness: 300 }}
						>
							<Image
								src={Logo || "/placeholder.svg"}
								alt="bar"
								className="w-10"
							/>
						</motion.div>
					</Link>

					<div className="hidden md:block relative">
						<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
						<Input
							type="search"
							placeholder="Type to search"
							className="w-64 pl-8 border-none bg-[#242427] text-white"
							onFocus={() => setSearchFocused(true)}
							onBlur={() => setSearchFocused(false)}
						/>
					</div>
				</div>

				<div className="flex items-center gap-5">
					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						{mobileSearchOpen ? (
							<X
								className="h-8 w-8 md:hidden cursor-pointer"
								onClick={toggleMobileSearch}
							/>
						) : (
							<Search
								className="h-8 w-8 md:hidden cursor-pointer"
								onClick={toggleMobileSearch}
							/>
						)}
					</motion.div>

					<motion.div
						className="relative cursor-pointer"
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.9 }}
					>
						<Bell className="h-8 w-8" />
						<span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs">
							5
						</span>
					</motion.div>

					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<MessageCircleMore className="h-8 w-8 cursor-pointer" />
					</motion.div>

					<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
						<Avatar className="h-8 w-8 border cursor-pointer">
							<AvatarImage src={User.src} />
							<AvatarFallback>U</AvatarFallback>
						</Avatar>
					</motion.div>
				</div>
			</motion.header>

			{/* Mobile Search Bar */}
			<AnimatePresence>
				{mobileSearchOpen && (
					<motion.div
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 60, opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.3 }}
						className="md:hidden bg-[#121212] px-4 py-3 border-t border-white/10"
					>
						<div className="relative">
							<Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
							<Input
								type="search"
								placeholder="Type to search"
								className="w-full pl-10 border-none bg-[#242427] text-white"
								autoFocus
							/>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
