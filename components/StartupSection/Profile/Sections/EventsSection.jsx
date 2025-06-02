"use client";

import { useState } from "react";
import { Calendar, Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate, limitWords } from "@/lib/utils";
import toast from "react-hot-toast";

export default function EventsSection({ events, isPrivate, theme, id }) {
	const [copiedLinks, setCopiedLinks] = useState({});

	// Filter events based on profile type
	const filteredEvents = events.filter((event) =>
		isPrivate ? true : !event.privateEvent
	);

	if (filteredEvents.length === 0) return null;

	const handleCopyLink = (eventId) => {
		const eventLink = `${window.location.origin}/meeting/schedule/${eventId}`;
		navigator.clipboard.writeText(eventLink);
		setCopiedLinks({ ...copiedLinks, [eventId]: true });
		toast.success("Link copied to clipboard");
		setTimeout(() => {
			setCopiedLinks({ ...copiedLinks, [eventId]: false });
		}, 2000);
	};

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">Events</h2>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{filteredEvents.map((event) => (
					<div
						key={event._id || event.id}
						className="rounded-lg p-4 bg-[var(--background-tertiary)] p-2 transition-colors hover:translate-x-1 transform hover:shadow-md"
					>
						<div className="flex items-start justify-between">
							<div>
								<h3 className="font-medium">{event.title}</h3>
								<p className="text-sm text-muted-foreground mt-1">
									{limitWords(event.description, 15)}
								</p>
							</div>

							{event.eventType && (
								<Badge
									variant="outline"
									className="bg-[var(--background-secondary)] border border-white/20 text-primary border-white/20"
								>
									{event.eventType}
								</Badge>
							)}
						</div>

						<div className="flex items-center gap-2 mt-3 text-sm text-muted-foreground">
							<Calendar className="h-4 w-4" />
							<span>{formatDate(event.date || event.createdAt)}</span>

							{event.virtual && (
								<Badge
									variant="outline"
									className="ml-auto  border border-white/20 bg-[var(--background-secondary)]"
								>
									Virtual
								</Badge>
							)}
						</div>

						<div className="flex items-center justify-between mt-4">
							<div className="text-sm">
								<span className="text-muted-foreground">
									{event.bookings?.length || 0} bookings
								</span>
							</div>

							<div className="flex gap-2">
								<Button
									variant="outline"
									size="sm"
									className="text-xs border border-white/20 bg-[var(--background-secondary)] cursor-pointer"
									onClick={() => handleCopyLink(event._id || event.id)}
								>
									<Copy className="h-3 w-3 mr-1" />
									{copiedLinks[event._id || event.id] ? "Copied!" : "Copy Link"}
								</Button>

								<Button
									variant="default"
									size="sm"
									className="text-xs bg-[var(--background-secondary)] cursor-pointer"
									onClick={() =>
										window.open(
											`/meeting/schedule/${event._id || event.id}`,
											"_blank"
										)
									}
								>
									<ExternalLink className="h-3 w-3 mr-1" />
									View
								</Button>
							</div>
						</div>

						{/* Private event details - only shown in private profile */}
						{isPrivate && event.privateDetails && (
							<div className="mt-3 bg-muted/30 p-3 rounded-md text-sm">
								<h4 className="text-xs font-medium text-muted-foreground mb-1">
									Private Details
								</h4>
								<p>{event.privateDetails}</p>
							</div>
						)}
					</div>
				))}
			</div>
		</section>
	);
}
