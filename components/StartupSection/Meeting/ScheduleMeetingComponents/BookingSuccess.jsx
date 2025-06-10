"use client";

import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import Router from "next/router";

const BookingSuccess = ({ onBackToMeetings }) => {
	return (
		<div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				className="max-w-md w-full"
			>
				<Card className="bg-[var(--background-primary)] border-none">
					<CardContent className="text-center p-8">
						<div className="text-6xl mb-4">🎉</div>
						<h2 className="text-2xl font-bold mb-2">Booking Successful!</h2>
						<p className="text-muted-foreground mb-6">
							Your meeting has been scheduled successfully. You'll receive a
							confirmation email shortly.
						</p>
						<Button
							onClick={onBackToMeetings}
							className="w-fit mx-auto bg-orange-500 hover:bg-orange-600 rounded-full cursor-pointer"
						>
							Back to Meetings
						</Button>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
};

export default BookingSuccess;
