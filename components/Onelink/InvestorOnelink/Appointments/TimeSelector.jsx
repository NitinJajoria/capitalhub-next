import { motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export function TimeSelector({ fromTime, toTime, timeFormat, onTimeChange }) {
	const generateTimeOptions = () => {
		const times = [];
		for (let hour = 0; hour < 24; hour++) {
			for (let minute = 0; minute < 60; minute += 30) {
				const timeString = `${hour.toString().padStart(2, "0")}:${minute
					.toString()
					.padStart(2, "0")}`;
				times.push(timeString);
			}
		}
		return times;
	};

	const timeOptions = generateTimeOptions();

	const handleFromTimeChange = (value) => {
		onTimeChange({ fromTime: value });

		// Auto-adjust end time to be at least 30 minutes after start time
		const [fromHour, fromMinute] = value.split(":").map(Number);
		const fromTotalMinutes = fromHour * 60 + fromMinute;
		const [toHour, toMinute] = toTime.split(":").map(Number);
		const toTotalMinutes = toHour * 60 + toMinute;

		if (toTotalMinutes <= fromTotalMinutes) {
			const newToTotalMinutes = fromTotalMinutes + 60; // Add 1 hour
			const newToHour = Math.floor(newToTotalMinutes / 60) % 24;
			const newToMinute = newToTotalMinutes % 60;
			const newToTime = `${newToHour.toString().padStart(2, "0")}:${newToMinute
				.toString()
				.padStart(2, "0")}`;
			onTimeChange({ fromTime: value, toTime: newToTime });
		}
	};

	const handleToTimeChange = (value) => {
		onTimeChange({ toTime: value });
	};

	const handleTimeFormatChange = (format) => {
		onTimeChange({ timeFormat: format });
	};

	const formatDisplayTime = (time24, format) => {
		const [hour, minute] = time24.split(":").map(Number);
		if (format === "24H") return time24;

		const hour12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
		const period = hour >= 12 ? "PM" : "AM";
		return `${hour12}:${minute.toString().padStart(2, "0")} ${period}`;
	};

	const getDurationText = () => {
		const [fromHour, fromMinute] = fromTime.split(":").map(Number);
		const [toHour, toMinute] = toTime.split(":").map(Number);

		const fromTotalMinutes = fromHour * 60 + fromMinute;
		const toTotalMinutes = toHour * 60 + toMinute;

		const durationMinutes = toTotalMinutes - fromTotalMinutes;

		if (durationMinutes <= 0) return "Invalid duration";

		const hours = Math.floor(durationMinutes / 60);
		const minutes = durationMinutes % 60;

		if (hours === 0) return `${minutes} minutes`;
		if (minutes === 0) return `${hours} hour${hours > 1 ? "s" : ""}`;
		return `${hours} hour${hours > 1 ? "s" : ""} ${minutes} minutes`;
	};

	return (
		<div className="space-y-6">
			{/* Time Format Toggle */}
			<div className="flex justify-start">
				<div className="flex gap-2 bg-[var(--background-secondary)] rounded-lg p-1">
					<Button
						variant={timeFormat === "AM" ? "default" : "ghost"}
						size="sm"
						onClick={() => handleTimeFormatChange("AM")}
						className={`rounded-md transition-all duration-200 cursor-pointer ${
							timeFormat === "AM"
								? "bg-lime-500 text-black hover:bg-lime-600"
								: "text-gray-300 hover:text-white hover:bg-[var(--background-tertiary)]"
						}`}
					>
						12 Hour
					</Button>
					<Button
						variant={timeFormat === "24H" ? "default" : "ghost"}
						size="sm"
						onClick={() => handleTimeFormatChange("24H")}
						className={`rounded-md transition-all duration-200 cursor-pointer ${
							timeFormat === "24H"
								? "bg-lime-500 text-black hover:bg-lime-600"
								: "text-gray-300 hover:text-white hover:bg-[var(--background-tertiary)]"
						}`}
					>
						24 Hour
					</Button>
				</div>
			</div>

			{/* Time Selection */}
			<div className="grid grid-cols-2 gap-4">
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3 }}
				>
					<Label className="text-gray-300 text-sm mb-2 block">From</Label>
					<Select value={fromTime} onValueChange={handleFromTimeChange}>
						<SelectTrigger className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 transition-colors">
							<SelectValue>
								{formatDisplayTime(fromTime, timeFormat)}
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="bg-gray-800 border-gray-600">
							{timeOptions.map((time) => (
								<SelectItem
									key={time}
									value={time}
									className="text-white hover:bg-gray-700 focus:bg-gray-700"
								>
									{formatDisplayTime(time, timeFormat)}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ duration: 0.3, delay: 0.1 }}
				>
					<Label className="text-gray-300 text-sm mb-2 block">To</Label>
					<Select value={toTime} onValueChange={handleToTimeChange}>
						<SelectTrigger className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 transition-colors">
							<SelectValue>{formatDisplayTime(toTime, timeFormat)}</SelectValue>
						</SelectTrigger>
						<SelectContent className="bg-gray-800 border-gray-600">
							{timeOptions.map((time) => (
								<SelectItem
									key={time}
									value={time}
									className="text-white hover:bg-gray-700 focus:bg-gray-700"
								>
									{formatDisplayTime(time, timeFormat)}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</motion.div>
			</div>

			{/* Duration Display */}
			<motion.div
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3, delay: 0.2 }}
				className="text-center p-3 bg-gray-700/50 rounded-lg"
			>
				<p className="text-gray-400 text-sm">Duration</p>
				<p className="text-lime-400 font-medium">{getDurationText()}</p>
			</motion.div>
		</div>
	);
}
