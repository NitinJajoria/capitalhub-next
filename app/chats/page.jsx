"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChatSidebar from "@/components/Chats/ChatSidebar.jsx";
import ChatMain from "@/components/Chats/ChatMain.jsx";
import ChatSettings from "@/components/Chats/ChatSettings.jsx";
import DeleteChatPopup from "@/components/Chats/DeleteChatPopup.jsx";
import { Toaster } from "@/components/ui/sonner";

const mockChats = [
	{
		id: "1",
		name: "Gopi Kadiyala",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/c_scale,q_67,w_244/v1692957944/TheCapitalHub/users/profilePictures/gopi-kadiyala_h0qllz.webp",
		lastMessage:
			"Hi, I am Harsh Shah. I would like to request access to your OneLink profile.",
		timestamp: "Jun 14, 2025",
		unreadCount: 0,
		isPinned: false,
		isOnline: true,
		isVerified: false,
		status: "Founder & CEO",
	},
	{
		id: "2",
		name: "Meet Dev",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1741853700/TheCapitalHub/users/profilePictures/vm1btjwuqakusrca7kfm.webp",
		lastMessage:
			"That sounds like a great opportunity! Let's discuss this further.",
		timestamp: "Apr 2, 2025",
		unreadCount: 2,
		isPinned: false,
		isOnline: false,
		isVerified: true,
		status: "Product Manager",
	},
	{
		id: "3",
		name: "Pramod Badiger",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1720428026/TheCapitalHub/startUps/logos/siorj2zc1q2ayvuwz7zw.webp",
		lastMessage:
			"I've reviewed your proposal and I'm interested in collaborating.",
		timestamp: "Mar 31, 2025",
		unreadCount: 0,
		isPinned: true,
		isOnline: true,
		isVerified: true,
		status: "Senior Developer",
	},
	{
		id: "4",
		name: "Dhairya Jain",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
		lastMessage:
			"Thanks for the quick response! Looking forward to our meeting.",
		timestamp: "Dec 28, 2024",
		unreadCount: 1,
		isPinned: false,
		isOnline: false,
		isVerified: true,
		status: "Marketing Lead",
	},
	{
		id: "5",
		name: "Utpal Doshi",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1741853700/TheCapitalHub/users/profilePictures/vm1btjwuqakusrca7kfm.webp",
		lastMessage:
			"The project timeline looks good. Let's proceed with the next phase.",
		timestamp: "Aug 9, 2024",
		unreadCount: 0,
		isPinned: false,
		isOnline: false,
		isVerified: true,
		status: "Business Analyst",
	},
	{
		id: "6",
		name: "Hari Rastogi",
		avatar:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1741853700/TheCapitalHub/users/profilePictures/vm1btjwuqakusrca7kfm.webp",
		lastMessage: "Welcome to the team! Excited to work with you.",
		timestamp: "Jul 15, 2024",
		unreadCount: 0,
		isPinned: false,
		isOnline: true,
		isVerified: true,
		status: "Tech Lead",
	},
];

export default function ChatsPage() {
	const [selectedChat, setSelectedChat] = useState(null);
	const [showSettings, setShowSettings] = useState(false);
	const [chats, setChats] = useState(mockChats);
	const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
	const [deletePopup, setDeletePopup] = useState({ show: false, chatId: null });

	useEffect(() => {
		document.title = "Chats | The Capital Hub";
	}, []);

	const handleChatSelect = (chatId) => {
		const chat = chats.find((c) => c.id === chatId);
		setSelectedChat(chat);

		// Mark messages as read
		setChats((prevChats) =>
			prevChats.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c))
		);
	};

	const handleBackToChats = () => {
		setSelectedChat(null);
		setShowSettings(false);
	};

	const togglePin = (chatId) => {
		setChats((prevChats) =>
			prevChats.map((chat) =>
				chat.id === chatId ? { ...chat, isPinned: !chat.isPinned } : chat
			)
		);
	};

	const handleDeleteChatRequest = (chatId) => {
		setDeletePopup({ show: true, chatId });
	};

	const handleDeleteChatConfirm = () => {
		if (deletePopup.chatId) {
			setChats((prevChats) =>
				prevChats.filter((chat) => chat.id !== deletePopup.chatId)
			);
			if (selectedChat?.id === deletePopup.chatId) {
				setSelectedChat(null);
			}
		}
		setDeletePopup({ show: false, chatId: null });
	};

	const handleDeleteChatCancel = () => {
		setDeletePopup({ show: false, chatId: null });
	};

	return (
		<div className="flex h-full">
			<AnimatePresence mode="wait">
				{/* Desktop Layout */}
				<div className="hidden md:flex w-full h-full">
					{/* Sidebar */}
					<motion.div
						initial={{ x: -320, opacity: 0 }}
						animate={{
							x: 0,
							opacity: 1,
							width: sidebarCollapsed ? 80 : 320,
						}}
						transition={{ duration: 0.4, ease: "easeOut" }}
						className="relative backdrop-blur-xl bg-[var(--background-primary)] border-t border-white/10 shadow-xl"
					>
						<ChatSidebar
							chats={chats}
							selectedChat={selectedChat}
							onChatSelect={handleChatSelect}
							onTogglePin={togglePin}
							onDeleteChat={handleDeleteChatRequest}
							collapsed={sidebarCollapsed}
							onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
						/>
					</motion.div>

					{/* Main Chat Area */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.4, delay: 0.1 }}
						className="flex-1 flex flex-col relative"
					>
						<ChatMain
							selectedChat={selectedChat}
							onShowSettings={() => setShowSettings(true)}
							onCloseSettings={() => setShowSettings(false)}
							showSettings={showSettings}
						/>
					</motion.div>

					{/* Settings Panel */}
					<AnimatePresence>
						{showSettings && selectedChat && (
							<motion.div
								initial={{ x: 400, opacity: 0 }}
								animate={{ x: 0, opacity: 1 }}
								exit={{ x: 400, opacity: 0 }}
								transition={{ duration: 0.4, ease: "easeOut" }}
								className="w-80 backdrop-blur-xl bg-[var(--background-primary)] shadow-xl"
							>
								<ChatSettings
									selectedChat={selectedChat}
									onClose={() => setShowSettings(false)}
								/>
							</motion.div>
						)}
					</AnimatePresence>
				</div>

				{/* Mobile Layout */}
				<div className="flex md:hidden w-full h-full">
					<div className="flex-1 flex flex-col relative">
						<AnimatePresence mode="wait">
							{!selectedChat ? (
								<motion.div
									key="sidebar"
									initial={{ x: -20, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									exit={{ x: -20, opacity: 0 }}
									transition={{ duration: 0.3 }}
									className="w-screen flex-1 backdrop-blur-xl bg-white/70 dark:bg-slate-900/70"
								>
									<ChatSidebar
										chats={chats}
										selectedChat={selectedChat}
										onChatSelect={handleChatSelect}
										onTogglePin={togglePin}
										onDeleteChat={handleDeleteChatRequest}
									/>
								</motion.div>
							) : (
								<motion.div
									key="chat"
									initial={{ x: 20, opacity: 0 }}
									animate={{ x: 0, opacity: 1 }}
									exit={{ x: 20, opacity: 0 }}
									transition={{ duration: 0.3 }}
									className="flex-1 flex flex-col backdrop-blur-xl bg-white/70 dark:bg-slate-900/70"
								>
									<ChatMain
										selectedChat={selectedChat}
										onShowSettings={() => setShowSettings(true)}
										onCloseSettings={() => setShowSettings(false)}
										showSettings={showSettings}
										isMobile={true}
										onBack={handleBackToChats}
									/>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>
			</AnimatePresence>

			{/* Delete Chat Popup */}
			<DeleteChatPopup
				show={deletePopup.show}
				onConfirm={handleDeleteChatConfirm}
				onCancel={handleDeleteChatCancel}
				chatName={chats.find((c) => c.id === deletePopup.chatId)?.name}
			/>

			<Toaster
				position="top-right"
				toastOptions={{
					style: {
						background: "rgba(255, 255, 255, 0.9)",
						backdropFilter: "blur(10px)",
						border: "1px solid rgba(255, 255, 255, 0.2)",
					},
				}}
			/>
		</div>
	);
}
