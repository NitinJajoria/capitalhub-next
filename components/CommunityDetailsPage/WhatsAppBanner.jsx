"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function WhatsAppBanner({ onJoin, onClose }) {
	const [isLoading, setIsLoading] = useState(false);

	const handleJoin = async () => {
		setIsLoading(true);
		try {
			await onJoin?.();
		} catch (error) {
			console.error("Failed to join WhatsApp group:", error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			className="mb-6"
		>
			<Card className="border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
				<CardContent className="p-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center space-x-3">
							<div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center">
								<MessageCircle className="h-5 w-5 text-white" />
							</div>
							<div>
								<h3 className="font-semibold text-green-800 dark:text-green-200">
									Join our WhatsApp Community
								</h3>
								<p className="text-sm text-green-600 dark:text-green-300">
									Get instant updates and connect with members
								</p>
							</div>
						</div>

						<div className="flex items-center space-x-2">
							<Button
								onClick={handleJoin}
								disabled={isLoading}
								className="bg-green-600 hover:bg-green-700 text-white"
								size="sm"
							>
								{isLoading ? "Joining..." : "Join Now"}
							</Button>
							<Button variant="ghost" size="sm" onClick={onClose}>
								<X className="h-4 w-4" />
							</Button>
						</div>
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
}
