"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCheck, MessageCircle, Download, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ChatMessages({
	messages,
	selectedChat,
	isTyping = false,
}) {
	const formatTime = (timestamp) => {
		return new Date(timestamp).toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const formatDate = (timestamp) => {
		const date = new Date(timestamp);
		const today = new Date();
		const yesterday = new Date(today);
		yesterday.setDate(yesterday.getDate() - 1);

		if (date.toDateString() === today.toDateString()) {
			return "Today";
		} else if (date.toDateString() === yesterday.toDateString()) {
			return "Yesterday";
		} else {
			return date.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric",
			});
		}
	};

	const groupMessagesByDate = (messages) => {
		const groups = {};
		messages.forEach((message) => {
			const date = formatDate(message.timestamp);
			if (!groups[date]) {
				groups[date] = [];
			}
			groups[date].push(message);
		});
		return groups;
	};

	const messageGroups = groupMessagesByDate(messages);

	const MessageBubble = ({ message, isMe }) => (
		<motion.div
			initial={{ opacity: 0, y: 20, scale: 0.95 }}
			animate={{ opacity: 1, y: 0, scale: 1 }}
			transition={{ duration: 0.3, ease: "easeOut" }}
			className={cn("flex gap-3 mb-6", isMe ? "justify-end" : "justify-start")}
		>
			{!isMe && (
				<motion.div
					initial={{ scale: 0 }}
					animate={{ scale: 1 }}
					transition={{ delay: 0.1 }}
				>
					<Avatar className="h-8 w-8 mt-1 ring-2 ring-white/50 shadow-sm">
						<AvatarImage
							src={selectedChat.avatar || "/placeholder.svg"}
							alt={selectedChat.name}
						/>
						<AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
							{selectedChat.name
								.split(" ")
								.map((n) => n[0])
								.join("")}
						</AvatarFallback>
					</Avatar>
				</motion.div>
			)}

			<div
				className={cn(
					"max-w-xs lg:max-w-md xl:max-w-lg",
					isMe && "order-first"
				)}
			>
				<motion.div
					whileHover={{ scale: 1.02 }}
					className={cn(
						"rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm relative",
						isMe
							? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white ml-auto"
							: "bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-white/20"
					)}
				>
					{/* <p className="text-sm leading-relaxed">{message.text}</p> */}

					{/* Image Attachment */}
					{message.image && (
						<div className="mb-3">
							<img
								src={message.image || "/placeholder.svg"}
								alt="Shared image"
								className="max-w-full h-auto rounded-lg"
								style={{ maxHeight: "200px" }}
							/>
						</div>
					)}

					{/* Video Attachment */}
					{message.video && (
						<div className="mb-3">
							<video
								controls
								className="max-w-full h-auto rounded-lg"
								style={{ maxHeight: "200px" }}
							>
								<source src={message.video} type="video/mp4" />
								Your browser does not support the video tag.
							</video>
						</div>
					)}

					{/* Document Attachment */}
					{message.document && (
						<div className="mb-3 p-3 bg-white/20 rounded-lg flex items-center gap-3">
							<div className="w-10 h-10 bg-white/30 rounded-lg flex items-center justify-center">
								<FileText className="h-5 w-5" />
							</div>
							<div className="flex-1">
								<p className="text-sm font-medium">{message.documentName}</p>
								<p className="text-xs opacity-70">Document</p>
							</div>
							<Button
								variant="ghost"
								size="sm"
								className="h-8 w-8 p-0 hover:bg-white/20"
								onClick={() => {
									// Handle document download
									const link = document.createElement("a");
									link.href = message.document;
									link.download = message.documentName;
									link.click();
								}}
							>
								<Download className="h-4 w-4" />
							</Button>
						</div>
					)}

					{/* Text Content */}
					{message.text && (
						<p className="text-sm leading-relaxed">{message.text}</p>
					)}

					{/* OneLink Request Status */}
					{message.type === "onelink-request" && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							transition={{ delay: 0.2 }}
							className="mt-3 pt-3 border-t border-white/20"
						>
							<div className="flex items-center gap-2 text-xs mb-2">
								<span className="font-medium">OneLink Request:</span>
								<Badge
									variant={
										message.status === "approved" ? "default" : "secondary"
									}
									className={cn(
										"h-5 text-xs",
										message.status === "approved"
											? "bg-green-500 hover:bg-green-600"
											: "bg-yellow-500 hover:bg-yellow-600"
									)}
								>
									{message.status?.charAt(0).toUpperCase() +
										message.status?.slice(1)}
								</Badge>
							</div>

							{message.status === "approved" && isMe && (
								<div className="flex gap-2">
									<Button
										size="sm"
										variant="outline"
										className="h-7 text-xs bg-white/20 border-white/30 hover:bg-white/30 text-white"
									>
										Access OneLink
									</Button>
									<Button
										size="sm"
										variant="outline"
										className="h-7 text-xs bg-white/20 border-white/30 hover:bg-white/30 text-white"
									>
										View Secret Key
									</Button>
								</div>
							)}

							{message.status === "pending" && !isMe && (
								<div className="flex gap-2">
									<Button
										size="sm"
										className="h-7 text-xs bg-green-600 hover:bg-green-700"
									>
										Approve
									</Button>
									<Button
										size="sm"
										variant="destructive"
										className="h-7 text-xs"
									>
										Reject
									</Button>
								</div>
							)}
						</motion.div>
					)}

					{/* Message status for sent messages */}
					{isMe && (
						<div className="flex items-center justify-end gap-1 mt-2">
							<span className="text-xs opacity-70">
								{formatTime(message.timestamp)}
							</span>
							<CheckCheck className="h-3 w-3 opacity-70" />
						</div>
					)}
				</motion.div>

				{!isMe && (
					<p className="text-xs text-slate-500 dark:text-slate-400 mt-1 ml-2">
						{formatTime(message.timestamp)}
					</p>
				)}
			</div>
		</motion.div>
	);

	const TypingIndicator = () => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			className="flex gap-3 mb-6"
		>
			<Avatar className="h-8 w-8 mt-1 ring-2 ring-white/50 shadow-sm">
				<AvatarImage
					src={selectedChat.avatar || "/placeholder.svg"}
					alt={selectedChat.name}
				/>
				<AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
					{selectedChat.name
						.split(" ")
						.map((n) => n[0])
						.join("")}
				</AvatarFallback>
			</Avatar>
			<div className="bg-white/80 dark:bg-slate-800/80 rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm border border-white/20">
				<div className="flex gap-1">
					{[0, 1, 2].map((i) => (
						<motion.div
							key={i}
							animate={{ scale: [1, 1.2, 1] }}
							transition={{
								duration: 0.6,
								repeat: Number.POSITIVE_INFINITY,
								delay: i * 0.2,
							}}
							className="w-2 h-2 bg-slate-400 rounded-full"
						/>
					))}
				</div>
			</div>
		</motion.div>
	);

	return (
		<div className="p-6 space-y-8">
			{Object.entries(messageGroups).map(([date, dateMessages]) => (
				<div key={date}>
					{/* Date Header */}
					<motion.div
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						className="flex justify-center mb-6"
					>
						<Badge
							variant="outline"
							className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-white/30 shadow-sm px-4 py-1"
						>
							{date}
						</Badge>
					</motion.div>

					{/* Messages for this date */}
					{dateMessages.map((message, index) => (
						<motion.div
							key={message.id}
							initial={{ opacity: 0, x: message.senderId === "me" ? 20 : -20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: index * 0.1 }}
						>
							<MessageBubble
								message={message}
								isMe={message.senderId === "me"}
							/>
						</motion.div>
					))}
				</div>
			))}

			{/* Typing Indicator */}
			<AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>

			{messages.length === 0 && (
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					className="flex flex-col items-center justify-center h-64 text-slate-500 dark:text-slate-400"
				>
					<div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
						<MessageCircle className="w-8 h-8 text-white" />
					</div>
					<p className="text-lg font-medium mb-2">No messages yet</p>
					<p className="text-sm opacity-70">Start the conversation!</p>
				</motion.div>
			)}
		</div>
	);
}
