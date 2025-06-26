"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

const mockNotifications = [
	{
		id: "1",
		user: {
			name: "Aman Dwivedi",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		action: "liked your",
		actionTarget: "post",
		content: "AI for debugging code. Is it helpful??",
		timestamp: "5 days ago",
		thumbnail:
			"https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RLTzsl1p2cIw0ycDRYbGBsmWHVLTK5.png",
		isRead: false,
	},
	{
		id: "2",
		user: {
			name: "Vishal Mishra",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		action: "liked your",
		actionTarget: "post",
		content: "AI for debugging code. Is it helpful??",
		timestamp: "1 week ago",
		thumbnail:
			"https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RLTzsl1p2cIw0ycDRYbGBsmWHVLTK5.png",
		isRead: false,
	},
	{
		id: "3",
		user: {
			name: "Vishal Mishra",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		action: "sent you a connection request",
		actionTarget: "",
		content: "",
		timestamp: "2 weeks ago",
		thumbnail: null,
		isRead: true,
	},
	{
		id: "4",
		user: {
			name: "Meet Dev",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		action: "liked your",
		actionTarget: "post",
		content: "Ton",
		timestamp: "1 month ago",
		thumbnail: null,
		isRead: true,
	},
	{
		id: "5",
		user: {
			name: "Nitin Kumar",
			avatar: "/placeholder.svg?height=40&width=40",
		},
		action: "liked your",
		actionTarget: "post",
		content:
			"Startups are built on ideas, but success comes from execution. 🚀 It's not about waiting for the per...",
		timestamp: "4 months ago",
		thumbnail: null,
		isRead: true,
	},
];

export default function NotificationPopup({ isOpen, onClose, onMarkAllRead }) {
	if (!isOpen) return null;
	const { currentSection } = useCurrentSection();
	const router = useRouter();

	return (
		<AnimatePresence>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				className="fixed inset-0 z-50 flex items-start justify-center pt-16"
				onClick={onClose}
			>
				{/* Backdrop */}
				<div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />

				{/* Notification Panel */}
				<motion.div
					initial={{ opacity: 0, scale: 0.95, y: -20 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					exit={{ opacity: 0, scale: 0.95, y: -20 }}
					transition={{ duration: 0.2, ease: "easeOut" }}
					className="relative w-full max-w-md mx-4 bg-[var(--background-primary)] rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
					onClick={(e) => e.stopPropagation()}
				>
					{/* Header */}
					<div className="flex items-center justify-between p-4 border-b border-white/10">
						<h2 className="text-lg font-semibold text-white">Notifications</h2>
						<div className="flex items-center gap-2">
							<Button
								variant="outline"
								size="sm"
								onClick={onMarkAllRead}
								className="text-xs bg-[var(--background-secondary)] border-white/10 hover:bg-[var(--background-tertiary)] cursor-pointer"
							>
								Mark all read
							</Button>
							<Button
								variant="ghost"
								size="sm"
								onClick={onClose}
								className="h-8 w-8 p-0 hover:bg-[var(--background-tertiary)] cursor-pointer"
							>
								<X className="h-4 w-4" />
							</Button>
						</div>
					</div>

					{/* Notifications List */}
					<div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
						{mockNotifications.map((notification, index) => (
							<motion.div
								key={notification.id}
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: index * 0.05 }}
								className={`p-4 border-b border-white/10 hover:bg-[var(--background-secondary)] cursor-pointer transition-colors ${
									!notification.isRead ? "bg-[var(--background-tertiary)]" : ""
								}`}
							>
								<div className="flex gap-3">
									<Avatar className="h-10 w-10 shrink-0">
										<AvatarImage
											src={notification.user.avatar || "/placeholder.svg"}
											alt={notification.user.name}
										/>
										<AvatarFallback className="bg-[var(--background-secondary)] text-sm">
											{notification.user.name
												.split(" ")
												.map((n) => n[0])
												.join("")}
										</AvatarFallback>
									</Avatar>

									<div className="flex-1 min-w-0">
										<div className="flex items-start justify-between gap-3">
											<div className="flex-1 min-w-0">
												<p className="text-sm text-white leading-relaxed">
													<span className="font-semibold text-orange-500">
														{notification.user.name}
													</span>{" "}
													<span className="text-gray-300">
														{notification.action}
													</span>{" "}
													{notification.actionTarget && (
														<span className="font-semibold text-orange-500">
															{notification.actionTarget}
														</span>
													)}
												</p>
												{notification.content && (
													<p className="text-sm text-gray-300 mt-1 leading-relaxed">
														{notification.content}
													</p>
												)}
												<p className="text-xs text-gray-500 mt-2">
													{notification.timestamp}
												</p>
											</div>

											{notification.thumbnail && (
												<div className="shrink-0">
													<img
														src={notification.thumbnail || "/placeholder.svg"}
														alt="Post thumbnail"
														className="w-12 h-12 rounded-lg object-cover"
													/>
												</div>
											)}
										</div>

										{!notification.isRead && (
											<div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
										)}
									</div>
								</div>
							</motion.div>
						))}
					</div>

					{/* Footer */}
					<div className="p-4 border-t border-white/10">
						<Button
							variant="outline"
							className="w-full bg-[var(--background-secondary)] border-white/10 hover:bg-[var(--background-tertiary)] cursor-pointer"
							onClick={() => {
								onClose();
								router.push(`/${currentSection}/notifications`);
							}}
						>
							Show all notifications
						</Button>
					</div>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	);
}
