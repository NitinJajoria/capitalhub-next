import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { DateTimeSelection } from "@/components/Onelink/InvestorOnelink/Appointments/DateTimeSelection.jsx";
import { MeetingDetailsForm } from "@/components/Onelink/InvestorOnelink/Appointments/MeetingDetailsForm.jsx";

export function Appointments() {
	const [appointmentData, setAppointmentData] = useState({
		selectedDate: null,
		fromTime: "09:00",
		toTime: "10:00",
		timeFormat: "AM",
		meetingTitle: "",
		agenda: "",
		uploadedFiles: [],
	});

	const updateAppointmentData = (updates) => {
		setAppointmentData((prev) => ({ ...prev, ...updates }));
	};

	const handleCreateSchedule = () => {
		console.log("Creating schedule with data:", appointmentData);
		// Handle schedule creation logic here
	};

	const handleCancel = () => {
		setAppointmentData({
			selectedDate: null,
			fromTime: "09:00",
			toTime: "10:00",
			timeFormat: "AM",
			meetingTitle: "",
			agenda: "",
			uploadedFiles: [],
		});
	};

	return (
		<div className="min-h-screen p-4 md:p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="mb-6"
				>
					<h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2">
						Schedule an Appointment
					</h1>
					<p className="text-gray-400 text-sm md:text-base">
						Select your preferred date and time for the meeting
					</p>
				</motion.div>

				{/* Main Content Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
					{/* Left Side - Date & Time Selection */}
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
					>
						<DateTimeSelection
							appointmentData={appointmentData}
							updateAppointmentData={updateAppointmentData}
						/>
					</motion.div>

					{/* Right Side - Meeting Details */}
					<motion.div
						initial={{ opacity: 0, x: 30 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6, delay: 0.3 }}
					>
						<MeetingDetailsForm
							appointmentData={appointmentData}
							updateAppointmentData={updateAppointmentData}
						/>
					</motion.div>
				</div>

				{/* Action Buttons */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.4 }}
					className="flex flex-col sm:flex-row justify-center gap-4 mt-8 md:mt-12"
				>
					<Button
						variant="outline"
						size="lg"
						onClick={handleCancel}
						className="border-white/20 text-gray-300 hover:bg-[var(--background-tertiary)] hover:text-white transition-all duration-200 cursor-pointer"
					>
						Cancel
					</Button>
					<Button
						size="lg"
						onClick={handleCreateSchedule}
						className="bg-lime-500 hover:bg-lime-600 text-black font-medium transition-all duration-200 transform hover:scale-105 cursor-pointer"
						disabled={
							!appointmentData.selectedDate || !appointmentData.meetingTitle
						}
					>
						Create Schedule
					</Button>
				</motion.div>
			</motion.div>
		</div>
	);
}
