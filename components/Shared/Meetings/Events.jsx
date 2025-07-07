"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import EventCard from "@/components/StartupSection/Meeting/EventCard.jsx";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import CreateEventModal from "@/components/StartupSection/Meeting/CreateEventPopup.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";
import { useGetEventsByUserQuery } from "@/redux/api/startupApi";

// const dummyEvents = [
// 	{
// 		id: "1",
// 		title: "Product Strategy Session",
// 		duration: 60,
// 		eventType: "Public",
// 		price: 500,
// 		bookings: 12,
// 		username: "john-doe",
// 		isActive: true,
// 	},
// 	{
// 		id: "2",
// 		title: "Technical Consultation",
// 		duration: 30,
// 		eventType: "Private",
// 		price: 0,
// 		bookings: 5,
// 		username: "john-doe",
// 		isActive: true,
// 	},
// ];

export default function EventsPage() {
	const { currentSection, highlightColor } = useCurrentSection();
	
	// const [events, setEvents] = useState([]);
	// const [loading, setLoading] = useState(true);
	
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [copiedLinks, setCopiedLinks] = useState({});

	// useEffect(() => {
	// 	// Simulate API call
	// 	setTimeout(() => {
	// 		setEvents(dummyEvents);
	// 		setLoading(false);
	// 	}, 1000);
	// }, []);

	// API query for events
	const { 
		data: eventsData, 
		isLoading: isEventsLoading, 
		isError: isEventsError, 
		error: eventsError,
		refetch: refetchEvents
	} = useGetEventsByUserQuery();


	const eventData = eventsData?.data || [];
	const events = eventData;
	const loading = isEventsLoading;

	const handleCopy = (eventId) => {
		setCopiedLinks((prev) => ({ ...prev, [eventId]: true }));
		toast.success("Link copied!, Event link has been copied to clipboard.");
		setTimeout(() => {
			setCopiedLinks((prev) => ({ ...prev, [eventId]: false }));
		}, 2000);
	};

	const handleDelete = (eventId) => {
		
		// setEvents((prev) => prev.filter((event) => event.id !== eventId));
		
		toast.success("Event deleted!, Event has been successfully deleted.");
		
		// Refetch events after deletion
		refetchEvents();
	};

	const handleCreateEvent = (eventData) => {
		// const newEvent = {
		// 	id: Date.now().toString(),
		// 	...eventData,
		// 	bookings: 0,
		// 	username: "john-doe",
		// 	isActive: true,
		// };
		// setEvents((prev) => [newEvent, ...prev]);
		
		toast.success("Event created!, Event has been successfully created.");
		setIsModalOpen(false);
		
		// Refetch events after creation
		refetchEvents();
	};

	if (loading) {
		return (
			<div>
				<LoadingSpinner />
			</div>
		);
	}

	if (isEventsError) {
		return (
			<div className="h-[calc(100vh-65px)] p-8">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="h-full space-y-6 bg-[var(--background-primary)] rounded-lg p-6"
				>
					<div className="text-center py-12">
						<p className="text-red-500 mb-4">
							Failed to load events: {eventsError?.message || 'Unknown error'}
						</p>
						<Button
							onClick={() => refetchEvents()}
							className={`bg-${highlightColor}-500 hover:bg-${highlightColor}-600`}
						>
							Retry
						</Button>
					</div>
				</motion.div>
			</div>
		);
	}

	return (
		<div className="h-[calc(100vh-65px)] p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="h-full space-y-6 bg-[var(--background-primary)] rounded-lg p-6"
			>
				<div className="flex justify-between items-center">
					<h1 className="text-3xl font-bold">Events</h1>
					<Button
						onClick={() => setIsModalOpen(true)}
						className={`bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
					>
						<Plus className="h-4 w-4 mr-2" />
						Create Event
					</Button>
				</div>

				{events.length === 0 ? (
					<div className="text-center py-12">
						<p className="text-muted-foreground">
							No events found. Create your first event!
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{events.map((event, index) => (
							<motion.div
								key={event.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}
							>
								<EventCard
									event={event}  
									onCopy={handleCopy}
									onDelete={handleDelete}
									copiedLinks={copiedLinks}
								/>
							</motion.div>
						))}
					</div>
				)}
			</motion.div>

			<CreateEventModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleCreateEvent}
			/>
		</div>
	);
}