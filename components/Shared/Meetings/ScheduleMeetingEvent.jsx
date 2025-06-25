"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import toast from "react-hot-toast";
import { useParams, useRouter } from "next/navigation";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import CalendarDatePicker from "@/components/StartupSection/Meeting/ScheduleMeetingComponents/CalendarPicker";
import TimeSlotPicker from "@/components/StartupSection/Meeting/ScheduleMeetingComponents/TimeSlotPicker";
import BookingForm from "@/components/StartupSection/Meeting/ScheduleMeetingComponents/BookingForm";
import BookingSuccess from "@/components/StartupSection/Meeting/ScheduleMeetingComponents/BookingSuccess";
import EventDetails from "@/components/StartupSection/Meeting/ScheduleMeetingComponents/EventDetails";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

export default function ScheduleMeetingEvent() {
	const { currentSection, highlightColor } = useCurrentSection();
	const router = useRouter();
	const [loading, setLoading] = useState(true);
	const [selectedDate, setSelectedDate] = useState(null);
	const [selectedTime, setSelectedTime] = useState(null);
	const [showForm, setShowForm] = useState(false);
	const [isBooked, setIsBooked] = useState(false);
	const [eventData, setEventData] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		additionalInfo: "",
	});

	// Dummy data
	const dummyEventData = {
		user: {
			firstName: "Nitin",
			lastName: "Kumar",
			email: "nitin.kumar@example.com",
			profilePicture:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
		},
		event: {
			title: "Product Strategy Session",
			description:
				"Comprehensive product strategy consultation for your startup",
			duration: 60,
			price: 500,
			discount: 10,
		},
		availability: {
			dayAvailability: [
				{ day: "monday", startTime: "09:00", endTime: "17:00" },
				{ day: "tuesday", startTime: "09:00", endTime: "17:00" },
				{ day: "wednesday", startTime: "09:00", endTime: "17:00" },
				{ day: "thursday", startTime: "09:00", endTime: "17:00" },
				{ day: "friday", startTime: "09:00", endTime: "17:00" },
			],
			minimumGap: 30,
		},
	};

	const timeSlots = [
		"09:00",
		"09:30",
		"10:00",
		"10:30",
		"11:00",
		"11:30",
		"12:00",
		"12:30",
		"13:00",
		"13:30",
		"14:00",
		"14:30",
		"15:00",
		"15:30",
		"16:00",
		"16:30",
		"17:00",
	];

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setEventData(dummyEventData);
			setLoading(false);
		}, 1000);
	}, []);

	const handleDateSelect = (date) => {
		setSelectedDate(date);
		setSelectedTime(null);
	};

	const handleTimeSelect = (time) => {
		setSelectedTime(time);
	};

	const handleProceed = () => {
		if (!selectedDate || !selectedTime) {
			toast.error("Please select date and time");
			// alert("Please select date and time");
			return;
		}
		setShowForm(true);
	};

	const handleSubmit = () => {
		// Simulate booking
		setTimeout(() => {
			setIsBooked(true);
			toast.success("Meeting scheduled!");
			// alert("Meeting scheduled!");
		}, 1000);
	};

	const handleBackToMeetings = () => {
		router.push(`/${currentSection}/events`);
		console.log("Navigate back to meetings");
	};

	const handleGoBack = () => {
		router.back();
		console.log("Go back");
	};

	if (loading) {
		return <LoadingSpinner />;
	}

	if (isBooked) {
		return <BookingSuccess onBackToMeetings={handleBackToMeetings} />;
	}

	return (
		<div className="h-fit p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
			>
				<Button
					variant="ghost"
					onClick={handleGoBack}
					className="w-fit mb-4 cursor-pointer bg-[var(--background-primary)] hover:bg-[var(--background-secondary)]"
				>
					<ArrowLeft className="h-4 w-4 mr-2" />
					Back
				</Button>

				<div className="grid lg:grid-cols-2 gap-8">
					{/* Left Panel - Event Details */}
					<EventDetails eventData={eventData} />

					{/* Right Panel - Scheduling */}
					<div className="space-y-6">
						{!showForm ? (
							<div className="flex flex-col space-y-4">
								{/* Calendar */}
								<Card className="bg-[var(--background-primary)] border-none">
									<CardHeader>
										<CardTitle>Select Date</CardTitle>
									</CardHeader>
									<CardContent>
										<CalendarDatePicker
											selectedDate={selectedDate}
											onDateSelect={handleDateSelect}
										/>
									</CardContent>
								</Card>

								{/* Time Slots */}
								{selectedDate && (
									<TimeSlotPicker
										selectedTime={selectedTime}
										onTimeSelect={handleTimeSelect}
										timeSlots={timeSlots}
									/>
								)}

								<Button
									onClick={handleProceed}
									disabled={!selectedDate || !selectedTime}
									className={`w-fit mx-auto bg-${highlightColor}-500 hover:bg-${highlightColor}-600 rounded-full cursor-pointer disabled:bg-${highlightColor}-500/50 disabled:cursor-not-allowed`}
								>
									{eventData.event.price > 0
										? "Proceed to Payment"
										: "Enter Details"}
								</Button>
							</div>
						) : (
							/* Booking Form */
							<BookingForm
								selectedDate={selectedDate}
								selectedTime={selectedTime}
								eventData={eventData}
								formData={formData}
								setFormData={setFormData}
								onSubmit={handleSubmit}
								onBack={() => setShowForm(false)}
							/>
						)}
					</div>
				</div>
			</motion.div>
		</div>
	);
}
