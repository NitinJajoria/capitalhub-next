"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SecretKeyForm({ isInvestor = false, onSubmit }) {
	const [secretKey, setSecretKey] = useState("");
	const [showKey, setShowKey] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const highlitedColor = !isInvestor ? "orange" : "lime";

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!secretKey.trim()) return;

		setIsSubmitting(true);
		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 1000));
		onSubmit(secretKey);
		setIsSubmitting(false);
	};

	return (
		<div className="min-h-screen flex items-center justify-center p-4">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="w-full max-w-md"
			>
				<Card className="shadow-xl border-0 bg-[var(--background-primary)]">
					<CardContent className="p-8">
						<div className="text-center mb-8">
							<h1
								className={`text-2xl font-bold mb-2 text-${highlitedColor}-500`}
							>
								OneLink
							</h1>
							<h2 className="text-xl font-semibold">
								Enter Secret Key to login
							</h2>
						</div>

						<form onSubmit={handleSubmit} className="space-y-6">
							<div className="relative">
								<Input
									type={showKey ? "text" : "password"}
									placeholder="Enter secret key here"
									value={secretKey}
									onChange={(e) => setSecretKey(e.target.value)}
									className={`pr-12 h-14 text-lg border-white/20 focus:border-${highlitedColor}-500 focus:ring-${highlitedColor}-500`}
									required
								/>
								<button
									type="button"
									onClick={() => setShowKey(!showKey)}
									className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showKey ? (
										<EyeOff className="h-5 w-5" />
									) : (
										<Eye className="h-5 w-5" />
									)}
								</button>
							</div>

							<Button
								type="submit"
								disabled={isSubmitting || !secretKey.trim()}
								className={`w-full h-12 bg-${highlitedColor}-500 hover:bg-${highlitedColor}-600 text-white font-medium text-lg rounded-full`}
							>
								{isSubmitting ? "Submitting..." : "Submit"}
							</Button>
						</form>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
}
