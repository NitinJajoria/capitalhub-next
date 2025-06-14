"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Share2, Settings, Check, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { ThemeToggleSidebar } from "@/components/Shared/ThemeToggle/ThemeToggleSidebar";

const navigationTabs = [
	{ id: "home", label: "Home", path: "" },
	{ id: "products", label: "Products & Services", path: "/products" },
	{ id: "people", label: "People", path: "/people" },
	{ id: "about", label: "About", path: "/about" },
];

export default function CommunityNavbar() {
	const params = useParams();
	const pathname = usePathname();
	const [community, setCommunity] = useState(null);
	const [loading, setLoading] = useState(true);
	const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
	const [receiveEmails, setReceiveEmails] = useState(true);
	const dropdownRef = useRef(null);

	const communityId = params.communityId;

	// Determine active tab based on pathname
	const getActiveTab = () => {
		if (pathname.endsWith("/about")) return "about";
		if (pathname.endsWith("/people")) return "people";
		if (pathname.endsWith("/products")) return "products";
		return "home";
	};

	const activeTab = getActiveTab();

	useEffect(() => {
		// Simulate API call to fetch community data
		const fetchCommunity = async () => {
			try {
				// In a real app, this would be an API call
				setTimeout(() => {
					setCommunity({
						_id: communityId,
						name: "Hustler's Club | Founders",
						image:
							"https://res.cloudinary.com/drjt9guif/image/upload/v1740132043/TheCapitalHub/posts/images/wkjwvp1uss62bx9n1tot.webp",
						members: Array(49).fill({}),
						postsCount: 15,
					});
					setLoading(false);
				}, 500);
			} catch (error) {
				console.error("Error fetching community:", error);
				setLoading(false);
			}
		};

		fetchCommunity();
	}, [communityId]);

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowSettingsDropdown(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	const handleShare = () => {
		const url = `${window.location.origin}/community/${communityId}`;
		navigator.clipboard.writeText(url);
		toast.success("Community link has been copied to clipboard.");
	};

	const handleSettingsClick = () => {
		setShowSettingsDropdown(!showSettingsDropdown);
	};

	const handleReceiveEmailsToggle = () => {
		setReceiveEmails(!receiveEmails);
		toast.success(
			receiveEmails
				? "Email notifications disabled"
				: "Email notifications enabled"
		);
	};

	const handleLeaveCommunity = () => {
		// In a real app, this would show a confirmation dialog
		toast.error("Leave community functionality would be implemented here");
	};

	return (
		<header className="bg-[#11131a] backdrop-blur-sm">
			<div className="h-20 p-5 px-8">
				<div className="flex items-center justify-between">
					{/* Community info */}
					<div className="flex items-center gap-3">
						<Avatar className="h-10 w-10">
							<AvatarImage src={community?.image || "/placeholder.svg"} />
							<AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold">
								HC
							</AvatarFallback>
						</Avatar>
						<div>
							<h1 className="text-lg font-bold text-white">
								{community?.name || "Loading..."}
							</h1>
							<p className="text-xs text-gray-400">
								{loading
									? "Loading..."
									: `${community?.members?.length || 0} members • ${
											community?.postsCount || 0
									  } posts`}
							</p>
						</div>
					</div>
					{/* Navigation tabs */}
					<div className="flex space-x-8">
						{navigationTabs.map((tab) => {
							const isActive = activeTab === tab.id;
							const href = `/community/${communityId}${tab.path}`;

							return (
								<Link key={tab.id} href={href}>
									<div className="relative pb-3">
										<span
											className={`text-sm font-medium transition-colors ${
												isActive
													? "text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff]"
													: "text-white-400 hover:text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff]"
											}`}
										>
											{tab.label}
										</span>
										{isActive && (
											<motion.div
												layoutId="activeTab"
												className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-[#fd5901] to-[#9306ff] rounded-full"
												transition={{
													type: "spring",
													stiffness: 380,
													damping: 30,
												}}
											/>
										)}
									</div>
								</Link>
							);
						})}
					</div>
					{/* Icon buttons */}
					<div className="flex items-center gap-2">
						<Button
							variant="ghost"
							size="icon"
							onClick={handleShare}
							className="text-gray-400 hover:text-white hover:bg-gray-800"
						>
							<Share2 className="h-5 w-5" />
						</Button>

						<div className="relative" ref={dropdownRef}>
							<Button
								variant="ghost"
								size="icon"
								onClick={handleSettingsClick}
								className="text-gray-400 hover:text-white hover:bg-gray-800"
							>
								<Settings className="h-5 w-5" />
							</Button>

							{showSettingsDropdown && (
								<motion.div
									initial={{ opacity: 0, y: -10 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -10 }}
									className="absolute right-0 top-full mt-2 w-64 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50"
								>
									<div className="py-2">
										<button
											onClick={handleReceiveEmailsToggle}
											className="flex items-center justify-between w-full px-4 py-3 text-sm text-white hover:bg-gray-800 transition-colors"
										>
											<span>Receive Community Emails</span>
											<div className="flex items-center">
												{receiveEmails && (
													<Check className="h-4 w-4 text-green-500 mr-2" />
												)}
												<div
													className={`w-4 h-4 border border-gray-500 rounded ${
														receiveEmails ? "bg-green-500 border-green-500" : ""
													}`}
												>
													{receiveEmails && (
														<Check className="h-3 w-3 text-white" />
													)}
												</div>
											</div>
										</button>

										<div className="border-t border-gray-700 my-1"></div>

										<button
											onClick={handleLeaveCommunity}
											className="flex items-center w-full px-4 py-3 text-sm text-red-400 hover:bg-gray-800 transition-colors"
										>
											<LogOut className="h-4 w-4 mr-3" />
											Leave Community
										</button>
									</div>
								</motion.div>
							)}
						</div>

						<div className="flex items-center gap-2 ml-2">
							{/* <div className="h-6 w-6 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
								<div className="h-3 w-3 rounded-full bg-white"></div>
							</div> */}
							<ThemeToggleSidebar />
							<Avatar className="h-12 w-12">
								<AvatarImage src="https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp" />
								<AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xs font-bold">
									U
								</AvatarFallback>
							</Avatar>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}
