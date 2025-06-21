"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DeleteChatPopup({
	show,
	onConfirm,
	onCancel,
	chatName,
}) {
	if (!show) return null;

	return (
		<AnimatePresence>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				className="fixed inset-0 z-50 flex items-center justify-center"
			>
				{/* Backdrop */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="absolute inset-0 bg-black/50 backdrop-blur-sm"
					onClick={onCancel}
				/>

				{/* Modal */}
				<motion.div
					initial={{ scale: 0.9, opacity: 0, y: 20 }}
					animate={{ scale: 1, opacity: 1, y: 0 }}
					exit={{ scale: 0.9, opacity: 0, y: 20 }}
					transition={{ type: "spring", duration: 0.3 }}
					className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-white/20 p-6 mx-4 max-w-md w-full"
				>
					{/* Close button */}
					<Button
						variant="ghost"
						size="sm"
						className="absolute top-4 right-4 h-8 w-8 p-0"
						onClick={onCancel}
					>
						<X className="h-4 w-4" />
					</Button>

					{/* Content */}
					<div className="text-center">
						<motion.div
							initial={{ scale: 0 }}
							animate={{ scale: 1 }}
							transition={{ delay: 0.1, type: "spring" }}
							className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
						>
							<AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
						</motion.div>

						<motion.h3
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
							className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2"
						>
							Delete Chat
						</motion.h3>

						<motion.p
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3 }}
							className="text-slate-600 dark:text-slate-400 mb-6"
						>
							Are you sure you want to delete your conversation with{" "}
							<span className="font-semibold text-slate-800 dark:text-slate-200">
								{chatName}
							</span>
							? This action cannot be undone.
						</motion.p>

						<motion.div
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4 }}
							className="flex gap-3 justify-center"
						>
							<Button
								variant="outline"
								onClick={onCancel}
								className="px-6 hover:bg-slate-50 dark:hover:bg-slate-700"
							>
								Cancel
							</Button>
							<Button
								variant="destructive"
								onClick={onConfirm}
								className="px-6 bg-red-600 hover:bg-red-700"
							>
								Delete
							</Button>
						</motion.div>
					</div>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	);
}
