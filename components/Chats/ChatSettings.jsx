"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
	X,
	Users,
	ImageIcon,
	Video,
	FileText,
	ChevronRight,
	Bell,
	BellOff,
	Star,
	Archive,
	Trash2,
	Shield,
	Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

const mockCommunities = [
	{
		id: "1",
		name: "Startup Founders",
		members: 1250,
		avatar: "/placeholder.svg?height=32&width=32",
	},
	{
		id: "2",
		name: "Tech Innovators",
		members: 890,
		avatar: "/placeholder.svg?height=32&width=32",
	},
	{
		id: "3",
		name: "Product Managers",
		members: 2100,
		avatar: "/placeholder.svg?height=32&width=32",
	},
];

const mockMedia = [
	{
		id: "1",
		type: "image",
		url: "/placeholder.svg?height=80&width=80",
		name: "Screenshot.png",
		date: "2025-03-31",
	},
	{
		id: "2",
		type: "video",
		url: "/placeholder.svg?height=80&width=80",
		name: "Demo.mp4",
		date: "2025-03-30",
	},
	{
		id: "3",
		type: "image",
		url: "/placeholder.svg?height=80&width=80",
		name: "Profile.jpg",
		date: "2025-03-29",
	},
	{
		id: "4",
		type: "image",
		url: "/placeholder.svg?height=80&width=80",
		name: "Presentation.png",
		date: "2025-03-28",
	},
	{
		id: "5",
		type: "video",
		url: "/placeholder.svg?height=80&width=80",
		name: "Meeting.mp4",
		date: "2025-03-27",
	},
	{
		id: "6",
		type: "image",
		url: "/placeholder.svg?height=80&width=80",
		name: "Document.jpg",
		date: "2025-03-26",
	},
	{
		id: "7",
		type: "image",
		url: "/placeholder.svg?height=80&width=80",
		name: "Document.jpg",
		date: "2025-03-26",
	},
	{
		id: "8",
		type: "image",
		url: "/placeholder.svg?height=80&width=80",
		name: "Document.jpg",
		date: "2025-03-26",
	},
];

const mockFiles = [
	{
		id: "1",
		type: "document",
		name: "Business Plan.pdf",
		size: "2.4 MB",
		date: "2025-03-31",
	},
	{
		id: "2",
		type: "document",
		name: "Pitch Deck.pptx",
		size: "5.1 MB",
		date: "2025-03-30",
	},
	{
		id: "3",
		type: "document",
		name: "Financial Report.xlsx",
		size: "1.8 MB",
		date: "2025-03-29",
	},
];

export default function ChatSettings({ selectedChat, onClose }) {
	const [showAllMedia, setShowAllMedia] = useState(false);
	const [showAllFiles, setShowAllFiles] = useState(false);
	const [notifications, setNotifications] = useState(true);

	const getFileIcon = (type) => {
		switch (type) {
			case "image":
				return <ImageIcon className="h-4 w-4" />;
			case "video":
				return <Video className="h-4 w-4" />;
			case "document":
				return <FileText className="h-4 w-4" />;
			default:
				return <FileText className="h-4 w-4" />;
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.3 }}
			className="flex flex-col h-full relative"
		>
			{/* Header */}
			<motion.div
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				className="relative z-10 flex items-center justify-between p-4 border-t border-white/10"
			>
				<h2 className="font-bold text-lg">Chat Info</h2>
				<Button
					variant="ghost"
					size="sm"
					onClick={onClose}
					className="h-8 w-8 p-0 hover:bg-white/60 hover:scale-110 transition-all cursor-pointer"
				>
					<X className="h-4 w-4" />
				</Button>
			</motion.div>

			<div className="flex-1 overflow-y-auto relative z-10 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
				{/* Profile Section */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.1 }}
					className="p-6 text-center"
				>
					<motion.div
						whileHover={{ scale: 1.05 }}
						className="relative inline-block mb-4"
					>
						<Avatar className="h-24 w-24 mx-auto ring-2 ring-yellow-500 shadow-xl">
							<AvatarImage
								src={selectedChat.avatar || "/placeholder.svg"}
								alt={selectedChat.name}
							/>
							<AvatarFallback className="text-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
								{selectedChat.name
									.split(" ")
									.map((n) => n[0])
									.join("")}
							</AvatarFallback>
						</Avatar>
					</motion.div>

					<div className="flex items-center justify-center gap-2 mb-2">
						<h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">
							{selectedChat.name}
						</h3>
						{selectedChat.isVerified && (
							<motion.div
								initial={{ scale: 0, rotate: -180 }}
								animate={{ scale: 1, rotate: 0 }}
								transition={{ delay: 0.2, type: "spring" }}
							>
								<Badge className="flex items-center justify-center h-6 w-6 p-0 rounded-full bg-yellow-500 shadow-lg">
									<span className="text-white text-sm">✓</span>
								</Badge>
							</motion.div>
						)}
					</div>

					<p className="text-sm text-slate-600 dark:text-slate-400 mb-4 font-medium">
						{selectedChat.status || "Founder & CEO"}
					</p>

					<motion.div
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ delay: 0.3 }}
						className="bg-[var(--background-secondary)] backdrop-blur-sm rounded-xl p-4"
					>
						<h4 className="font-semibold mb-3">ABOUT</h4>
						<p className="text-sm leading-relaxed">
							A seasoned founder, brings extensive experience within the startup
							ecosystem. Having built and scaled ventures, he understands the
							challenges founders face and is dedicated to supporting innovative
							startups. As an active investor, Pramod has a keen eye for
							spotting high-potential opportunities and helping startups secure
							the right partnerships for growth.
						</p>
					</motion.div>
				</motion.div>

				{/* Quick Actions */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.2 }}
					className="p-4"
				>
					<div className="grid grid-cols-2 gap-3">
						<Button
							variant="default"
							className="h-12 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer backdrop-blur-sm"
						>
							<Star className="h-4 w-4 mr-2" />
							Favorite
						</Button>
						<Button
							variant="default"
							className="h-12 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer backdrop-blur-sm"
						>
							<Archive className="h-4 w-4 mr-2" />
							Archive
						</Button>
					</div>
				</motion.div>

				{/* Settings */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.3 }}
					className="p-4"
				>
					<h4 className="font-semibold mb-3">Settings</h4>
					<div className="space-y-3">
						<div className="flex items-center justify-between p-3 rounded-lg bg-[var(--background-secondary)] backdrop-blur-sm">
							<div className="flex items-center gap-3">
								{notifications ? (
									<Bell className="h-4 w-4" />
								) : (
									<BellOff className="h-4 w-4" />
								)}
								<span className="text-sm font-medium">Notifications</span>
							</div>
							<Switch
								checked={notifications}
								onCheckedChange={setNotifications}
							/>
						</div>
					</div>
				</motion.div>

				{/* Communities Section */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.4 }}
					className="p-4"
				>
					<div className="flex items-center gap-2 mb-4">
						<Users className="h-4 w-4" />
						<span className="text-sm font-semibold uppercase tracking-wide">
							Member in {mockCommunities.length} Communities
						</span>
					</div>

					<div className="space-y-2">
						{mockCommunities.map((community, index) => (
							<motion.div
								key={community.id}
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.1 * index }}
								className="flex items-center gap-3 p-3 rounded-lg bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer transition-all backdrop-blur-sm"
							>
								<Avatar className="h-10 w-10">
									<AvatarImage
										src={community.avatar || "/placeholder.svg"}
										alt={community.name}
									/>
									<AvatarFallback className="bg-gradient-to-br from-orange-400 to-orange-600 text-xs">
										<Users className="h-4 w-4" />
									</AvatarFallback>
								</Avatar>
								<div className="flex-1">
									<p className="font-medium text-sm">{community.name}</p>
									<p className="text-xs">
										{community.members.toLocaleString()} members
									</p>
								</div>
								<ChevronRight className="h-4 w-4" />
							</motion.div>
						))}
					</div>
				</motion.div>

				{/* Media Section */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.5 }}
					className="p-4"
				>
					<div className="flex items-center justify-between mb-4">
						<div className="flex items-center gap-2">
							<ImageIcon className="h-4 w-4" />
							<span className="text-sm font-semibold uppercase tracking-wide">
								Media ({mockMedia.length})
							</span>
						</div>
						{mockMedia.length > 6 && (
							<Button
								variant="ghost"
								size="sm"
								className="text-xs p-4 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
								onClick={() => setShowAllMedia(!showAllMedia)}
							>
								{showAllMedia ? "Show Less" : "Show All"}
							</Button>
						)}
					</div>

					<div className="grid grid-cols-3 gap-2">
						{(showAllMedia ? mockMedia : mockMedia.slice(0, 6)).map(
							(item, index) => (
								<motion.div
									key={item.id}
									initial={{ opacity: 0, scale: 0.8 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{ delay: 0.05 * index }}
									whileHover={{ scale: 1.05 }}
									className="group relative aspect-square rounded-lg overflow-hidden bg-[var(--background-secondary)] cursor-pointer"
								>
									<Image
										src={item.url || "/placeholder.svg"}
										width={100}
										height={100}
										alt={item.name}
										className="w-full h-full object-cover"
									/>
									<div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
										<motion.div
											initial={{ scale: 0 }}
											whileHover={{ scale: 1 }}
											className="bg-white/90 dark:bg-slate-800/90 rounded-full p-2 backdrop-blur-sm"
										>
											{getFileIcon(item.type)}
										</motion.div>
									</div>
								</motion.div>
							)
						)}
					</div>

					{mockMedia.length === 0 && (
						<p className="text-sm text-center py-8">No media files shared</p>
					)}
				</motion.div>

				{/* Files Section */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.6 }}
					className="p-4"
				>
					<div className="flex items-center justify-between mb-4">
						<div className="flex items-center gap-2">
							<FileText className="h-4 w-4" />
							<span className="text-sm font-semibold uppercase tracking-wide">
								Files ({mockFiles.length})
							</span>
						</div>
						{mockFiles.length > 3 && (
							<Button
								variant="ghost"
								size="sm"
								className="text-xs p-4 bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer"
								onClick={() => setShowAllFiles(!showAllFiles)}
							>
								{showAllFiles ? "Show Less" : "Show All"}
							</Button>
						)}
					</div>

					<div className="space-y-2">
						{(showAllFiles ? mockFiles : mockFiles.slice(0, 3)).map(
							(file, index) => (
								<motion.div
									key={file.id}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.1 * index }}
									className="group flex items-center gap-3 p-3 rounded-lg bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] cursor-pointer transition-all backdrop-blur-sm"
								>
									<div className="w-10 h-10 bg-[var(--background-tertiary)] rounded-lg flex items-center justify-center">
										{getFileIcon(file.type)}
									</div>
									<div className="flex-1 min-w-0">
										<p className="font-medium text-sm truncate">{file.name}</p>
										<p className="text-xs">{file.size}</p>
									</div>
									<Button
										variant="ghost"
										size="sm"
										className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
									>
										<Download className="h-4 w-4" />
									</Button>
								</motion.div>
							)
						)}
					</div>

					{mockFiles.length === 0 && (
						<p className="text-sm text-center py-8">No files shared</p>
					)}
				</motion.div>

				{/* Danger Zone */}
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.7 }}
					className="p-4"
				>
					<h4 className="font-semibold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
						<Shield className="h-4 w-4" />
						Danger Zone
					</h4>
					<div className="space-y-2">
						<Button
							variant="outline"
							className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:bg-red-900/20 cursor-pointer"
						>
							<Trash2 className="h-4 w-4 mr-2" />
							Delete Conversation
						</Button>
					</div>
				</motion.div>
			</div>
		</motion.div>
	);
}
