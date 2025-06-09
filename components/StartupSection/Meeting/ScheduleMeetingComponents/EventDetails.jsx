"use client";

import { Clock, Video } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const EventDetails = ({ eventData }) => {
	const calculateDiscountedPrice = (price, discount) => {
		if (discount > 0) {
			return Math.round(price * (1 - discount / 100));
		}
		return price;
	};

	return (
		<div className="space-y-6">
			<Card className="bg-[var(--background-primary)] border-none">
				<CardHeader>
					<div className="flex items-center gap-4">
						<Avatar className="h-16 w-16 object-cover">
							<AvatarImage
								src={eventData.user.profilePicture || "/placeholder.svg"}
							/>
							<AvatarFallback>
								{eventData.user.firstName[0]}
								{eventData.user.lastName[0]}
							</AvatarFallback>
						</Avatar>
						<div>
							<CardTitle className="text-xl">
								{eventData.user.firstName} {eventData.user.lastName}
							</CardTitle>
							<p className="text-muted-foreground">{eventData.user.email}</p>
						</div>
					</div>
				</CardHeader>
			</Card>

			<Card className="bg-[var(--background-primary)] border-none">
				<CardHeader>
					<CardTitle>{eventData.event.title}</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="flex items-center gap-4 text-sm text-muted-foreground">
						<div className="flex items-center gap-1">
							<Clock className="h-4 w-4" />
							{eventData.event.duration} minutes
						</div>
						<div className="flex items-center gap-1">
							<Video className="h-4 w-4" />
							Google Meet
						</div>
					</div>

					<div className="flex items-center gap-2">
						{eventData.event.price > 0 ? (
							<div className="flex items-center gap-2">
								{eventData.event.discount > 0 && (
									<Badge
										variant="outline"
										className="line-through bg-[var(--background-secondary)] border-white/20"
									>
										₹{eventData.event.price}
									</Badge>
								)}
								<Badge className="text-md">
									₹
									{calculateDiscountedPrice(
										eventData.event.price,
										eventData.event.discount
									)}
								</Badge>
							</div>
						) : (
							<Badge variant="secondary">Free</Badge>
						)}
					</div>

					<p className="text-sm text-muted-foreground">
						{eventData.event.description}
					</p>
				</CardContent>
			</Card>
		</div>
	);
};

export default EventDetails;
