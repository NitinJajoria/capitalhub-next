"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
	MoreVertical,
	Settings,
	Star,
	Archive,
	Trash2,
	Volume2,
	VolumeX,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
	DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import ChatMessages from "@/components/Chats/ChatMessages.jsx";
import ChatInput from "@/components/Chats/ChatInput.jsx";
import { MessageCircle, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const mockMessages = [
	{
		id: "1",
		senderId: "other",
		text: "Hi, I am Harsh Shah. I would like to request access to your OneLink profile.",
		timestamp: "2025-03-31T10:24:00Z",
		type: "onelink-request",
		status: "approved",
	},
	{
		id: "2",
		senderId: "me",
		text: "Sure, I'll approve your request. Welcome to the network!",
		timestamp: "2025-03-31T10:25:00Z",
	},
	{
		id: "3",
		senderId: "other",
		text: "Thank you so much! I'm excited to connect and explore potential collaboration opportunities.",
		timestamp: "2025-03-31T10:26:00Z",
	},
	{
		id: "4",
		senderId: "me",
		text: "I'd love to hear more about your current projects. Are you available for a quick call this week?",
		timestamp: "2025-03-31T10:28:00Z",
	},
];

export default function ChatMain({
	selectedChat,
	onShowSettings,
	onCloseSettings,
	showSettings,
	isMobile = false,
	onBack,
}) {
	const [messages, setMessages] = useState(mockMessages);
	const [isTyping, setIsTyping] = useState(false);
	const messagesEndRef = useRef(null);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	const handleSendMessage = (messageData) => {
		const newMessage = {
			id: Date.now().toString(),
			senderId: "me",
			text: messageData.text || messageData, // Handle both string and object
			timestamp: new Date().toISOString(),
			image: messageData.image || null,
			video: messageData.video || null,
			document: messageData.document || null,
			documentName: messageData.documentName || null,
		};
		setMessages((prev) => [...prev, newMessage]);

		// Simulate typing indicator
		setIsTyping(true);
		setTimeout(() => {
			setIsTyping(false);
			// Simulate response
			const responseMessage = {
				id: (Date.now() + 1).toString(),
				senderId: "other",
				text: "Thanks for your message! I'll get back to you soon.",
				timestamp: new Date().toISOString(),
			};
			setMessages((prev) => [...prev, responseMessage]);
		}, 2000);
	};

	const handleClearChat = () => {
		setMessages([]);
	};

	const handleBlockUser = () => {
		console.log("Block user");
	};

	if (!selectedChat) {
		return (
			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.4 }}
				className="flex-1 flex flex-col items-center justify-center relative"
			>
				{/* Background decoration */}
				<div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-purple-50/50 dark:from-slate-800/30 dark:via-slate-700/20 dark:to-slate-600/30" />

				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.2 }}
					className="text-center relative z-10"
				>
					<div className="w-64 h-64 mx-auto mb-8 relative">
						<motion.div
							animate={{
								rotate: [0, 5, -5, 0],
								scale: [1, 1.05, 1],
							}}
							transition={{
								duration: 4,
								repeat: Number.POSITIVE_INFINITY,
								ease: "easeInOut",
							}}
							className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 rounded-3xl shadow-2xl flex items-center justify-center"
						>
							<motion.div
								animate={{ scale: [1, 1.1, 1] }}
								transition={{
									duration: 2,
									repeat: Number.POSITIVE_INFINITY,
									ease: "easeInOut",
								}}
							>
								<MessageCircle className="w-24 h-24 text-white" />
							</motion.div>
						</motion.div>

						{/* Floating elements */}
						<motion.div
							animate={{
								y: [0, -10, 0],
								rotate: [0, 180, 360],
							}}
							transition={{
								duration: 3,
								repeat: Number.POSITIVE_INFINITY,
								ease: "easeInOut",
							}}
							className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full shadow-lg"
						/>
						<motion.div
							animate={{
								y: [0, 10, 0],
								x: [0, 5, 0],
							}}
							transition={{
								duration: 2.5,
								repeat: Number.POSITIVE_INFINITY,
								ease: "easeInOut",
								delay: 0.5,
							}}
							className="absolute -bottom-2 -left-6 w-6 h-6 bg-pink-400 rounded-full shadow-lg"
						/>
					</div>

					<motion.h3
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.4 }}
						className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-3"
					>
						Select a conversation
					</motion.h3>
					<motion.p
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.6 }}
						className="text-slate-600 dark:text-slate-400 text-lg"
					>
						Choose from your existing conversations or start a new one
					</motion.p>
				</motion.div>
			</motion.div>
		);
	}

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.4 }}
			className="h-[calc(100vh-64px)] flex-1 flex flex-col relative"
		>
			{/* Background */}
			<div className="absolute inset-0 bg-gradient-to-b from-white/80 via-blue-50/30 to-indigo-50/50 dark:from-slate-900/80 dark:via-slate-800/30 dark:to-slate-700/50" />

			{/* Chat Header */}
			<motion.div
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.4, delay: 0.1 }}
				className="relative z-10 flex items-center justify-between p-4 backdrop-blur-xl bg-[var(--background-primary)] border-t border-white/10 shadow-sm h-16"
			>
				{/* Back Button and User Details */}
				<div className="flex items-center gap-4">
					{/* Back Button */}
					<ArrowLeft
						onClick={onBack}
						className="flex md:hidden h-10 w-10 p-1 hover:bg-[var(--background-secondary)] rounded-full hover:scale-105 transition-all cursor-pointer"
					/>

					<div className="flex items-center gap-4">
						<div className="relative">
							<Avatar className="h-12 w-12 ring-2 ring-white/50 shadow-lg">
								<AvatarImage
									src={selectedChat.avatar || "/placeholder.svg"}
									alt={selectedChat.name}
								/>
								<AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold">
									{selectedChat.name
										.split(" ")
										.map((n) => n[0])
										.join("")}
								</AvatarFallback>
							</Avatar>
						</div>
						<div>
							<div className="flex items-center gap-2 mb-1">
								<h2 className="font-bold text-lg">{selectedChat.name}</h2>
							</div>
							<p className="text-sm font-medium">{selectedChat.status}</p>
						</div>
					</div>
				</div>

				<div className="flex items-center gap-2">
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								variant="secondary"
								size="icon"
								className="h-10 w-10 p-0 hover:bg-white/60 dark:hover:bg-slate-800/60 hover:scale-110 transition-all"
							>
								<MoreVertical className="h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent
							align="end"
							className="w-48 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all border-white/20"
						>
							<DropdownMenuItem className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600">
								<Star className="h-4 w-4 mr-2" />
								Add to Favorites
							</DropdownMenuItem>
							<DropdownMenuItem className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600">
								<Volume2 className="h-4 w-4 mr-2" />
								Mute Notifications
							</DropdownMenuItem>
							<DropdownMenuItem className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600">
								<Archive className="h-4 w-4 mr-2" />
								Archive Chat
							</DropdownMenuItem>
							<DropdownMenuSeparator />
							<DropdownMenuItem
								onClick={handleClearChat}
								className="cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600"
							>
								<Trash2 className="h-4 w-4 mr-2" />
								Clear Chat
							</DropdownMenuItem>
							<DropdownMenuItem
								className="text-red-600 dark:text-red-400 cursor-pointer hover:bg-gradient-to-r hover:from-indigo-700 to-blue-600"
								onClick={handleBlockUser}
							>
								<VolumeX className="h-4 w-4 mr-2" />
								Block User
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>

					{!isMobile && (
						<Button
							variant="ghost"
							size="sm"
							className={cn(
								"h-10 w-10 p-0 hover:bg-white/60 dark:hover:bg-slate-800/60 hover:scale-110 transition-all"
							)}
							onClick={showSettings ? onCloseSettings : onShowSettings}
						>
							{showSettings ? (
								<ChevronRight className="h-4 w-4" />
							) : (
								<ChevronLeft className="h-4 w-4" />
							)}
						</Button>
					)}
				</div>
			</motion.div>

			{/* Messages */}
			<div className="flex-1 overflow-y-auto relative z-10 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">
				<ChatMessages
					messages={messages}
					selectedChat={selectedChat}
					isTyping={isTyping}
				/>
				<div ref={messagesEndRef} />
			</div>

			{/* Chat Input */}
			<motion.div
				initial={{ y: 20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.4, delay: 0.2 }}
				className="relative z-10 "
			>
				<ChatInput onSendMessage={handleSendMessage} />
			</motion.div>
		</motion.div>
	);
}
