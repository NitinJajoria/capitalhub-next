"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Search,
	Pin,
	MessageCircle,
	MoreVertical,
	Trash2,
	Archive,
	Bell,
	ChevronLeft,
	ChevronRight,
	Plus,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function ChatSidebar({
	chats,
	selectedChat,
	onChatSelect,
	onTogglePin,
	onDeleteChat,
	collapsed = false,
	onToggleCollapse,
}) {
	const [searchQuery, setSearchQuery] = useState("");

	const filteredChats = chats.filter((chat) =>
		chat.name.toLowerCase().includes(searchQuery.toLowerCase())
	);

	const pinnedChats = filteredChats.filter((chat) => chat.isPinned);
	const regularChats = filteredChats.filter((chat) => !chat.isPinned);

	const formatTime = (timestamp) => {
		if (!timestamp) return "";
		const date = new Date(timestamp);
		const now = new Date();
		const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

		if (diffInDays === 0) return "Today";
		if (diffInDays === 1) return "Yesterday";
		if (diffInDays < 7) return `${diffInDays}d`;
		return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
	};

	const ChatItem = ({ chat, isPinned = false }) => (
		<motion.div
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ scale: collapsed ? 1 : 1.02, y: -2 }}
			whileTap={{ scale: 0.98 }}
			className={cn(
				"relative flex gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300",
				"hover:bg-[var(--background-secondary)] border-white/20",
				selectedChat?.id === chat.id &&
					"bg-[var(--background-secondary)] shadow-[var(--background-secondary)]",
				collapsed && "justify-center"
			)}
			onClick={() => onChatSelect(chat.id)}
		>
			<div className="relative">
				<Avatar
					className={cn(
						"transition-all duration-300",
						collapsed ? "h-10 w-10" : "h-12 w-12"
					)}
				>
					<AvatarImage
						src={chat.avatar || "/placeholder.svg"}
						alt={chat.name}
					/>
					<AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold">
						{chat.name
							.split(" ")
							.map((n) => n[0])
							.join("")}
					</AvatarFallback>
				</Avatar>
				{/* {chat.isOnline && (
					<motion.div
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"
					/>
				)} */}
			</div>

			{!collapsed && (
				<>
					<div className="flex-1 min-w-0">
						<div className="flex items-center gap-2 mb-1">
							<h3 className="font-semibold text-sm truncate">{chat.name}</h3>
							{isPinned && (
								<Pin className="h-3 w-3 text-orange-500 fill-current" />
							)}
						</div>
						<p className="text-xs truncate leading-relaxed">
							{chat.lastMessage}
						</p>
						{chat.status && <p className="text-xs mt-1">{chat.status}</p>}
					</div>

					<div className="flex flex-col items-end gap-2">
						<div className="flex items-center gap-2">
							{chat.unreadCount > 0 && (
								<motion.div
									initial={{ scale: 0 }}
									animate={{ scale: 1 }}
									transition={{ type: "spring", stiffness: 500, damping: 30 }}
								>
									<Badge className="h-5 min-w-5 text-xs px-1.5 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 shadow-lg">
										{chat.unreadCount}
									</Badge>
								</motion.div>
							)}
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant="ghost"
										size="sm"
										className="h-6 w-6 p-0 hover:bg-[var(--background-tertiary)] cursor-pointer"
										onClick={(e) => e.stopPropagation()}
									>
										<MoreVertical className="h-3 w-3" />
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent
									align="end"
									className="w-48 bg-[var(--background-secondary)] border-white/20"
								>
									<DropdownMenuItem
										onClick={(e) => {
											e.stopPropagation();
											onTogglePin(chat.id);
										}}
									>
										<Pin className="h-4 w-4 mr-2" />
										{isPinned ? "Unpin" : "Pin"} Chat
									</DropdownMenuItem>
									<DropdownMenuItem>
										<Bell className="h-4 w-4 mr-2" />
										Mute Notifications
									</DropdownMenuItem>
									<DropdownMenuItem>
										<Archive className="h-4 w-4 mr-2" />
										Archive Chat
									</DropdownMenuItem>
									<DropdownMenuSeparator />
									<DropdownMenuItem
										className="text-red-600 dark:text-red-400"
										onClick={(e) => {
											e.stopPropagation();
											onDeleteChat(chat.id);
										}}
									>
										<Trash2 className="h-4 w-4 mr-2" />
										Delete Chat
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>

						{chat.timestamp && (
							<span className="text-xs font-medium">
								{formatTime(chat.timestamp)}
							</span>
						)}
					</div>
				</>
			)}

			{collapsed && chat.unreadCount > 0 && (
				<motion.div
					initial={{ scale: 0 }}
					animate={{ scale: 1 }}
					className="absolute -top-1 -right-1"
				>
					<Badge className="h-5 min-w-5 text-xs px-1.5 bg-gradient-to-r from-red-500 to-pink-500 shadow-lg">
						{chat.unreadCount}
					</Badge>
				</motion.div>
			)}
		</motion.div>
	);

	return (
		<div className="flex flex-col h-full relative">
			{/* Header */}
			<motion.div
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				className={`py-4 ${
					collapsed ? "px-0" : "px-4"
				} px-4 h-16 flex items-center`}
			>
				<div className="flex items-center justify-between w-full">
					{!collapsed && (
						<h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-slate-200 dark:to-slate-400 bg-clip-text text-transparent">
							Chats
						</h1>
					)}
					<div className={`flex items-center ${collapsed ? "gap-1" : "gap-2"}`}>
						{/* <Button
							variant="ghost"
							size="sm"
							className="h-8 w-8 p-0 hover:bg-white/60 dark:hover:bg-slate-800/60"
						>
							<Plus className="h-4 w-4" />
						</Button> */}
						{onToggleCollapse && (
							<Button
								variant="ghost"
								size="sm"
								className="h-8 w-8 p-0 hover:bg-white/60 dark:hover:bg-slate-800/60"
								onClick={onToggleCollapse}
							>
								{collapsed ? (
									<ChevronRight className="h-4 w-4" />
								) : (
									<ChevronLeft className="h-4 w-4" />
								)}
							</Button>
						)}
					</div>
				</div>
			</motion.div>

			<div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">
				{/* Search */}
				{!collapsed && (
					<motion.div
						initial={{ scale: 0.9, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ delay: 0.1 }}
						className="relative m-4"
					>
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
						<Input
							placeholder="Search conversations..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-10 bg-[var(--background-secondary)] border-white/20 focus:border-blue-300 focus:ring-blue-200 backdrop-blur-sm"
						/>
					</motion.div>
				)}

				{/* Pinned Chats */}
				{pinnedChats.length > 0 && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.2 }}
						className="p-4"
					>
						{!collapsed && (
							<div className="flex items-center gap-2 mb-3">
								<Pin className="h-4 w-4 text-orange-500" />
								<span className="text-sm font-semibold uppercase tracking-wide">
									Pinned
								</span>
							</div>
						)}
						<div className="space-y-2">
							{pinnedChats.map((chat, index) => (
								<motion.div
									key={chat.id}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: 0.1 * index }}
								>
									<ChatItem chat={chat} isPinned={true} />
								</motion.div>
							))}
						</div>
					</motion.div>
				)}

				{/* All Messages */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.3 }}
					className="p-4"
				>
					<div className="flex items-center justify-between mb-3">
						{!collapsed && (
							<div className="flex items-center gap-2">
								<MessageCircle className="h-4 w-4" />
								<span className="text-sm font-semibold uppercase tracking-wide">
									Recent
								</span>
							</div>
						)}
					</div>

					<div className="space-y-2">
						{regularChats.map((chat, index) => (
							<motion.div
								key={chat.id}
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.1 * index }}
							>
								<ChatItem chat={chat} />
							</motion.div>
						))}
					</div>
				</motion.div>

				{filteredChats.length === 0 && (
					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						className="flex flex-col items-center justify-center h-32 text-slate-500 dark:text-slate-400"
					>
						<MessageCircle className="h-8 w-8 mb-2 opacity-50" />
						<p className="text-sm">No conversations found</p>
					</motion.div>
				)}
			</div>
		</div>
	);
}
