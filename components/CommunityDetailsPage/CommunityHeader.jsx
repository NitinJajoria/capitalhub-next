"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Share2, Settings, Users, MessageSquare, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import toast from "react-hot-toast";

const navigationTabs = [
	{ id: "home", label: "Home" },
	{ id: "products", label: "Products & Services" },
	{ id: "people", label: "People" },
	{ id: "about", label: "About" },
];

export default function CommunityHeader({
	community,
	activeTab,
	onTabChange,
	isAdmin,
	isMember,
	onShare,
	onJoin,
	onLeave,
	currentUser,
}) {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	const handleShare = () => {
		const url = `${window.location.origin}/community/${community._id}`;
		navigator.clipboard.writeText(url);
		toast.success("Link copied! Community link has been copied to clipboard.");
		onShare?.(url);
	};

	return (
		<div className="bg-card border-b">
			{/* Hero Banner */}
			<div className="relative h-48 md:h-64 overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5">
					<div className="absolute inset-0 bg-[url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gKbC0GFIMHPt1mVKr1uDT0zfVB84vW.png')] bg-cover bg-center opacity-20" />
					<div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
				</div>

				{/* Community Logo */}
				<motion.div
					className="absolute bottom-4 left-4 md:left-8"
					initial={{ scale: 0, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ delay: 0.2 }}
				>
					<div className="relative">
						<Avatar className="h-20 w-20 md:h-24 md:w-24 border-4 border-background shadow-lg">
							<AvatarImage src={community?.image || "/placeholder.svg"} />
							<AvatarFallback className="text-2xl font-bold">
								{community?.name?.charAt(0)}
							</AvatarFallback>
						</Avatar>
					</div>
				</motion.div>

				{/* Header Actions */}
				<div className="absolute top-4 right-4 flex items-center gap-2">
					<Button variant="ghost" size="sm" onClick={handleShare}>
						<Share2 className="h-4 w-4" />
					</Button>

					{isAdmin && (
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="ghost" size="sm">
									<Settings className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent>
								<DropdownMenuItem>Edit Community</DropdownMenuItem>
								<DropdownMenuItem>Manage Members</DropdownMenuItem>
								<DropdownMenuItem>Settings</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					)}

					{/* Mobile Menu Toggle */}
					<Button
						variant="ghost"
						size="sm"
						className="md:hidden"
						onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
					>
						{isMobileMenuOpen ? (
							<X className="h-4 w-4" />
						) : (
							<Menu className="h-4 w-4" />
						)}
					</Button>
				</div>
			</div>

			{/* Community Info */}
			<div className="px-4 md:px-8 py-6">
				<div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
					<div className="flex-1">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3 }}
						>
							<div className="flex items-center gap-3 mb-2">
								<h1 className="text-2xl md:text-3xl font-bold">
									{community?.name}
								</h1>
								{isMember && (
									<Badge variant="secondary">
										<Users className="h-3 w-3 mr-1" />
										Member
									</Badge>
								)}
								{isAdmin && (
									<Badge>
										<Settings className="h-3 w-3 mr-1" />
										Admin
									</Badge>
								)}
							</div>

							<p className="text-muted-foreground mb-3 max-w-2xl">
								{community?.description}
							</p>

							<div className="flex items-center gap-4 text-sm text-muted-foreground">
								<span className="flex items-center gap-1">
									<Users className="h-4 w-4" />
									{community?.members?.length || 0} members
								</span>
								<span className="flex items-center gap-1">
									<MessageSquare className="h-4 w-4" />
									{community?.postsCount || 0} posts
								</span>
							</div>
						</motion.div>
					</div>

					{/* Join/Leave Button */}
					{!isAdmin && (
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: 0.4 }}
						>
							{isMember ? (
								<Button variant="outline" onClick={onLeave}>
									Leave Community
								</Button>
							) : (
								<Button onClick={onJoin}>Join Community</Button>
							)}
						</motion.div>
					)}
				</div>

				{/* Navigation Tabs - Desktop */}
				<motion.nav
					className="hidden md:flex mt-6 border-t pt-4"
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5 }}
				>
					<div className="flex space-x-8">
						{navigationTabs.map((tab) => (
							<button
								key={tab.id}
								onClick={() => onTabChange(tab.id)}
								className={`pb-2 px-1 text-sm font-medium transition-colors relative ${
									activeTab === tab.id
										? "text-primary"
										: "text-muted-foreground hover:text-foreground"
								}`}
							>
								{tab.label}
								{activeTab === tab.id && (
									<motion.div
										className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
										layoutId="activeTab"
									/>
								)}
							</button>
						))}
					</div>
				</motion.nav>

				{/* Mobile Navigation */}
				{isMobileMenuOpen && (
					<motion.nav
						className="md:hidden mt-4 border-t pt-4"
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: "auto" }}
						exit={{ opacity: 0, height: 0 }}
					>
						<div className="space-y-2">
							{navigationTabs.map((tab) => (
								<button
									key={tab.id}
									onClick={() => {
										onTabChange(tab.id);
										setIsMobileMenuOpen(false);
									}}
									className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
										activeTab === tab.id
											? "bg-primary text-primary-foreground"
											: "text-muted-foreground hover:text-foreground hover:bg-accent"
									}`}
								>
									{tab.label}
								</button>
							))}
						</div>
					</motion.nav>
				)}
			</div>
		</div>
	);
}
