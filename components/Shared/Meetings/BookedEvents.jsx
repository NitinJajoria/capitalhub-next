"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Video, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Dummy data
const dummyBookings = [
	{
		id: "1",
		title: "Product Strategy Session",
		attendeeName: "Alice Johnson",
		attendeeEmail: "alice@example.com",
		date: "2024-01-15",
		startTime: "10:00 AM",
		endTime: "11:00 AM",
		duration: 60,
		meetingLink: "https://meet.google.com/abc-def-ghi",
		status: "upcoming",
	},
	{
		id: "2",
		title: "Technical Consultation",
		attendeeName: "Bob Smith",
		attendeeEmail: "bob@example.com",
		date: "2024-01-10",
		startTime: "2:00 PM",
		endTime: "2:30 PM",
		duration: 30,
		meetingLink: "https://meet.google.com/xyz-uvw-rst",
		status: "past",
	},
];

export default function BookedEvents() {
	const { currentSection, highlightColor } = useCurrentSection();
	const [bookings, setBookings] = useState([]);
	const [loading, setLoading] = useState(true);
	const [activeTab, setActiveTab] = useState("upcoming");

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setBookings(dummyBookings);
			setLoading(false);
		}, 1000);
	}, []);

	const handleCancelMeeting = (bookingId) => {
		setBookings((prev) => prev.filter((booking) => booking.id !== bookingId));
		toast.success("Meeting cancelled");
	};

	const filteredBookings = bookings.filter(
		(booking) => booking.status === activeTab
	);

	if (loading) {
		return (
			<div>
				<LoadingSpinner />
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
				<h1 className="text-3xl font-bold">Booked Events</h1>

				<Tabs value={activeTab} onValueChange={setActiveTab}>
					<TabsList className="bg-[var(--background-secondary)] rounded-lg border border-white/20 space-x-2">
						<TabsTrigger
							value="upcoming"
							className={
								activeTab === "upcoming"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`
									: `hover:bg-${highlightColor}-500/20 cursor-pointer`
							}
						>
							Upcoming
						</TabsTrigger>
						<TabsTrigger
							value="past"
							className={
								activeTab === "past"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`
									: `hover:bg-${highlightColor}-500/20 cursor-pointer`
							}
						>
							Past
						</TabsTrigger>
					</TabsList>

					<TabsContent value={activeTab} className="mt-6">
						{filteredBookings.length === 0 ? (
							<div className="text-center py-12">
								<p className="text-muted-foreground">
									No {activeTab} meetings found.
								</p>
							</div>
						) : (
							<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
								{filteredBookings.map((booking, index) => (
									<motion.div
										key={booking.id}
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: index * 0.1 }}
									>
										<Card className="bg-[var(--background-secondary)] border-white/20">
											<CardHeader>
												<CardTitle className="flex justify-between items-start">
													<div>
														<h3 className="text-lg">{booking.title}</h3>
														<p className="text-sm text-muted-foreground">
															with {booking.attendeeName} (
															{booking.attendeeEmail})
														</p>
													</div>
													<Badge
														variant={
															activeTab === "upcoming" ? "default" : "secondary"
														}
													>
														{activeTab === "upcoming"
															? "Upcoming"
															: "Completed"}
													</Badge>
												</CardTitle>
											</CardHeader>

											<CardContent>
												<div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
													<div className="flex items-center gap-1">
														<Calendar className="h-4 w-4" />
														{booking.date}
													</div>
													<div className="flex items-center gap-1">
														<Clock className="h-4 w-4" />
														{booking.startTime} - {booking.endTime}
													</div>
													<div className="flex items-center gap-1">
														<Clock className="h-4 w-4" />
														{booking.duration} minutes
													</div>
												</div>

												<div className="flex gap-2">
													<Button asChild>
														<a
															href={booking.meetingLink}
															target="_blank"
															rel="noopener noreferrer"
														>
															<Video className="h-4 w-4 mr-2" />
															Join Meeting
														</a>
													</Button>
													{activeTab === "upcoming" && (
														<Button
															variant="destructive"
															onClick={() => handleCancelMeeting(booking.id)}
														>
															<Trash2 className="h-4 w-4 mr-2" />
															Cancel
														</Button>
													)}
												</div>
											</CardContent>
										</Card>
									</motion.div>
								))}
							</div>
						)}
					</TabsContent>
				</Tabs>
			</motion.div>
		</div>
	);
}
