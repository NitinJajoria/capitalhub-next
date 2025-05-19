"use client";

import { useState } from "react";
import { TimerIcon as TimeIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TimePickerDemo({ time, setTime }) {
	const [open, setOpen] = useState(false);

	const hours = Array.from({ length: 12 }, (_, i) => i + 1);
	const minutes = Array.from({ length: 60 }, (_, i) => i);
	const periods = ["AM", "PM"];

	const handleHourChange = (hour) => {
		const newTime = new Date(time);
		const isPM = newTime.getHours() >= 12;
		newTime.setHours(
			isPM ? (hour === 12 ? 12 : hour + 12) : hour === 12 ? 0 : hour
		);
		setTime(newTime);
	};

	const handleMinuteChange = (minute) => {
		const newTime = new Date(time);
		newTime.setMinutes(minute);
		setTime(newTime);
	};

	const handlePeriodChange = (period) => {
		const newTime = new Date(time);
		const currentHour = newTime.getHours();
		const isPM = period === "PM";

		if (isPM && currentHour < 12) {
			newTime.setHours(currentHour + 12);
		} else if (!isPM && currentHour >= 12) {
			newTime.setHours(currentHour - 12);
		}

		setTime(newTime);
	};

	const currentHour = time.getHours() % 12 || 12;
	const currentMinute = time.getMinutes();
	const currentPeriod = time.getHours() >= 12 ? "PM" : "AM";

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button variant="outline" size="icon">
					<TimeIcon className="h-4 w-4" />
				</Button>
			</PopoverTrigger>
			<PopoverContent className="w-auto p-4" align="end">
				<div className="grid gap-4">
					<div className="grid gap-2">
						<div className="flex justify-between">
							<Label>Hour</Label>
							<Label>Minute</Label>
							<Label>Period</Label>
						</div>
						<div className="flex space-x-2">
							<div className="grid grid-cols-4 gap-2 h-[200px] overflow-y-auto p-2">
								{hours.map((hour) => (
									<Button
										key={hour}
										variant={hour === currentHour ? "default" : "outline"}
										className={cn(
											"h-8 w-8",
											hour === currentHour &&
												"bg-orange-500 hover:bg-orange-600"
										)}
										onClick={() => handleHourChange(hour)}
									>
										{hour}
									</Button>
								))}
							</div>
							<div className="grid grid-cols-4 gap-2 h-[200px] overflow-y-auto p-2">
								{minutes.map((minute) => (
									<Button
										key={minute}
										variant={minute === currentMinute ? "default" : "outline"}
										className={cn(
											"h-8 w-8",
											minute === currentMinute &&
												"bg-orange-500 hover:bg-orange-600"
										)}
										onClick={() => handleMinuteChange(minute)}
									>
										{minute.toString().padStart(2, "0")}
									</Button>
								))}
							</div>
							<div className="grid grid-cols-1 gap-2 h-[200px] overflow-y-auto p-2">
								{periods.map((period) => (
									<Button
										key={period}
										variant={period === currentPeriod ? "default" : "outline"}
										className={cn(
											"h-8 w-16",
											period === currentPeriod &&
												"bg-orange-500 hover:bg-orange-600"
										)}
										onClick={() => handlePeriodChange(period)}
									>
										{period}
									</Button>
								))}
							</div>
						</div>
					</div>
					<Button
						onClick={() => setOpen(false)}
						className="bg-orange-500 hover:bg-orange-600"
					>
						Done
					</Button>
				</div>
			</PopoverContent>
		</Popover>
	);
}
