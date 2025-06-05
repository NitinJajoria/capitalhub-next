import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarPicker } from "@/components/Onelink/InvestorOnelink/Appointments/CalendarPicker.jsx";
import { TimeSelector } from "@/components/Onelink/InvestorOnelink/Appointments/TimeSelector.jsx";

export function DateTimeSelection({ appointmentData, updateAppointmentData }) {
	const formatSelectedDate = () => {
		if (!appointmentData.selectedDate) return "No date selected";

		const options = {
			weekday: "long",
			year: "numeric",
			month: "long",
			day: "numeric",
		};
		return appointmentData.selectedDate.toLocaleDateString("en-US", options);
	};

	const formatTimeRange = () => {
		const { fromTime, toTime, timeFormat } = appointmentData;
		return `${fromTime} ${timeFormat} - ${toTime} ${timeFormat}`;
	};

	return (
		<div className="space-y-6">
			{/* Selected Date & Time Summary */}
			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.4 }}
			>
				<Card className="bg-gradient-to-r from-lime-500/10 to-green-500/10 border-lime-500/20">
					<CardContent className="p-4">
						<div className="flex items-center gap-3 mb-2">
							<Calendar className="h-5 w-5 text-lime-400" />
							<span className="text-white font-medium">Selected Schedule</span>
						</div>
						<p className="text-gray-300 text-sm mb-1">{formatSelectedDate()}</p>
						{appointmentData.selectedDate && (
							<div className="flex items-center gap-2">
								<Clock className="h-4 w-4 text-lime-400" />
								<span className="text-gray-300 text-sm">
									{formatTimeRange()}
								</span>
							</div>
						)}
					</CardContent>
				</Card>
			</motion.div>

			{/* Calendar Picker */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
			>
				<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
					<CardHeader className="pb-4">
						<CardTitle className="text-white flex items-center gap-2">
							<Calendar className="h-5 w-5 text-lime-400" />
							Select Date
						</CardTitle>
					</CardHeader>
					<CardContent>
						<CalendarPicker
							selectedDate={appointmentData.selectedDate}
							onDateSelect={(date) =>
								updateAppointmentData({ selectedDate: date })
							}
						/>
					</CardContent>
				</Card>
			</motion.div>

			{/* Time Selector */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2 }}
			>
				<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
					<CardHeader className="pb-4">
						<CardTitle className="text-white flex items-center gap-2">
							<Clock className="h-5 w-5 text-lime-400" />
							Select Time
						</CardTitle>
					</CardHeader>
					<CardContent>
						<TimeSelector
							fromTime={appointmentData.fromTime}
							toTime={appointmentData.toTime}
							timeFormat={appointmentData.timeFormat}
							onTimeChange={(timeData) => updateAppointmentData(timeData)}
						/>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
}
