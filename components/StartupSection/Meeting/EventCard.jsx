"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Copy, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function EventCard({ event, onCopy, onDelete, onViewBookings }) {
	const handleCopy = () => {
		const link = `${event.url}`;
		navigator.clipboard.writeText(link);
		onCopy?.(event.id);
	};
// to reove rupee symbol
	const extractPrice = (priceStr) => {
		if (!priceStr) return 0;
		const numStr = priceStr.toString().replace(/[₹\s]/g, '');
		return parseFloat(numStr) || 0;
	};

	// Calculate final price after discount
	const originalPrice = extractPrice(event?.price);
	const discountAmount = extractPrice(event?.discount);
	const finalPrice = Math.max(0, originalPrice - discountAmount);

	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.9 }}
			animate={{ opacity: 1, scale: 1 }}
			whileHover={{ scale: 1.02 }}
			transition={{ duration: 0.2 }}
		>
			<Card className="h-full bg-[var(--background-secondary)] border-white/20">
				<CardHeader>
					<CardTitle className="text-lg">{event.title}</CardTitle>
					<div className="flex items-center gap-4 text-sm text-muted-foreground">
						<div className="flex items-center gap-1">
							<Clock className="h-4 w-4" />
							{event?.duration}
						</div>
						<div className="flex items-center gap-1">
							<Calendar className="h-4 w-4" />
							{event?.eventType}
						</div>
					</div>
				</CardHeader>

				<CardContent>
					<div className="flex justify-between items-center">
						<div className="flex items-center gap-2">
							{discountAmount > 0 && originalPrice > finalPrice && (
								<span className="text-sm text-muted-foreground line-through">
									₹{originalPrice}
								</span>
							)}
							<Badge
								variant={finalPrice > 0 ? "default" : "secondary"}
								className="bg-[var(--background-tertiary)]"
							>
								{finalPrice > 0 ? `₹${finalPrice}` : "Free"}
							</Badge>
						</div>
						<div className="flex items-center gap-1 text-sm text-muted-foreground">
							<Users className="h-4 w-4" />
							{event?.bookings || 0} bookings
						</div>
					</div>
				</CardContent>

				<CardFooter className="flex gap-2">
					<Button
						variant="outline"
						size="sm"
						onClick={handleCopy}
						className="bg-[var(--background-tertiary)] border-none cursor-pointer"
					>
						<Copy className="h-4 w-4 mr-1" />
						Copy Link
					</Button>
					<Button
						variant="outline"
						size="sm"
						onClick={() => onViewBookings?.(event)}
						className="bg-[var(--background-tertiary)] border-none cursor-pointer"
					>
						<Users className="h-4 w-4 mr-1" />
						View
					</Button>
					<Button
						variant="destructive"
						size="sm"
						onClick={() => onDelete?.(event.id)}
						className="cursor-pointer"
					>
						<Trash2 className="h-4 w-4" />
					</Button>
				</CardFooter>
			</Card>
		</motion.div>
	);
}