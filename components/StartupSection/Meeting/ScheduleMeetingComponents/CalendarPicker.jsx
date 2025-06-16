"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Enhanced CalendarPicker Component
const CalendarDatePicker = ({ selectedDate, onDateSelect }) => {
	const { currentSection, highlightColor } = useCurrentSection();
	const [currentDate, setCurrentDate] = useState(new Date());

	const today = new Date();
	const currentMonth = currentDate.getMonth();
	const currentYear = currentDate.getFullYear();

	const monthNames = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];

	const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

	const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
	const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
	const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

	const navigateMonth = (direction) => {
		setCurrentDate((prev) => {
			const newDate = new Date(prev);
			newDate.setMonth(prev.getMonth() + direction);
			return newDate;
		});
	};

	const isDateSelected = (date) => {
		if (!selectedDate) return false;
		return (
			date.getDate() === selectedDate.getDate() &&
			date.getMonth() === selectedDate.getMonth() &&
			date.getFullYear() === selectedDate.getFullYear()
		);
	};

	const isToday = (date) => {
		return (
			date.getDate() === today.getDate() &&
			date.getMonth() === today.getMonth() &&
			date.getFullYear() === today.getFullYear()
		);
	};

	const isPastDate = (date) => {
		const dateOnly = new Date(
			date.getFullYear(),
			date.getMonth(),
			date.getDate()
		);
		const todayOnly = new Date(
			today.getFullYear(),
			today.getMonth(),
			today.getDate()
		);
		return dateOnly < todayOnly;
	};

	const generateCalendarDays = () => {
		const days = [];

		// Previous month's trailing days
		for (let i = firstDayOfMonth - 1; i >= 0; i--) {
			const day = daysInPrevMonth - i;
			const date = new Date(currentYear, currentMonth - 1, day);
			days.push({
				date,
				isCurrentMonth: false,
				isDisabled: true,
			});
		}

		// Current month's days
		for (let day = 1; day <= daysInMonth; day++) {
			const date = new Date(currentYear, currentMonth, day);
			days.push({
				date,
				isCurrentMonth: true,
				isDisabled: isPastDate(date),
			});
		}

		// Next month's leading days
		const remainingCells = 42 - days.length;
		for (let day = 1; day <= remainingCells; day++) {
			const date = new Date(currentYear, currentMonth + 1, day);
			days.push({
				date,
				isCurrentMonth: false,
				isDisabled: true,
			});
		}

		return days;
	};

	const calendarDays = generateCalendarDays();

	return (
		<div className="w-full">
			{/* Calendar Header */}
			<div className="flex items-center justify-between mb-6">
				<Button
					variant="ghost"
					size="icon"
					onClick={() => navigateMonth(-1)}
					className="text-gray-400 hover:text-white hover:bg-[var(--background-secondary)] cursor-pointer"
				>
					<ChevronLeft className="h-4 w-4" />
				</Button>

				<motion.h3
					key={`${currentMonth}-${currentYear}`}
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-white font-semibold text-lg"
				>
					{monthNames[currentMonth]} {currentYear}
				</motion.h3>

				<Button
					variant="ghost"
					size="icon"
					onClick={() => navigateMonth(1)}
					className="text-gray-400 hover:text-white hover:bg-[var(--background-secondary)] cursor-pointer"
				>
					<ChevronRight className="h-4 w-4" />
				</Button>
			</div>

			{/* Day Headers */}
			<div className="grid grid-cols-7 gap-1 mb-2">
				{dayNames.map((day) => (
					<div
						key={day}
						className="text-center text-xs font-medium text-gray-400 py-2"
					>
						{day}
					</div>
				))}
			</div>

			{/* Calendar Grid */}
			<AnimatePresence mode="wait">
				<motion.div
					key={`${currentMonth}-${currentYear}`}
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: -20 }}
					transition={{ duration: 0.2 }}
					className="grid grid-cols-7 gap-1"
				>
					{calendarDays.map((dayData, index) => {
						const { date, isCurrentMonth, isDisabled } = dayData;
						const selected = isDateSelected(date);
						const today = isToday(date);

						return (
							<motion.button
								key={`${date.getTime()}-${index}`}
								whileHover={!isDisabled ? { scale: 1.05 } : {}}
								whileTap={!isDisabled ? { scale: 0.95 } : {}}
								onClick={() => !isDisabled && onDateSelect(date)}
								disabled={isDisabled}
								className={`flex items-center justify-center mx-auto
                  h-10 w-10 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                  ${
										selected
											? `bg-${highlightColor}-500 text-white shadow-lg shadow-orange-500/25`
											: today && isCurrentMonth
											? "bg-[var(--background-secondary)] text-white"
											: isCurrentMonth && !isDisabled
											? "text-gray-300 hover:bg-[var(--background-secondary)] hover:text-white"
											: "text-gray-600 cursor-not-allowed"
									}
                  ${!isCurrentMonth ? "opacity-70" : ""}
                `}
							>
								{date.getDate()}
							</motion.button>
						);
					})}
				</motion.div>
			</AnimatePresence>
		</div>
	);
};
export default CalendarDatePicker;
