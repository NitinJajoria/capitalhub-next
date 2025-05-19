"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import { scheduleCampaign } from "@/lib/Services/campaignService.js";
import { dialogVariants } from "@/lib/animations.js";
import { Calendar } from "@/components/ui/calendar";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { TimePickerDemo } from "@/components/StartupSection/Campaign/TimePickerDemo.jsx";

export function ScheduleCampaignPopup({
	open,
	onOpenChange,
	campaignId,
	onSuccess,
}) {
	const [date, setDate] = useState(new Date());
	const [time, setTime] = useState(new Date());
	const [isScheduling, setIsScheduling] = useState(false);

	const handleSchedule = async () => {
		if (!campaignId) return;

		try {
			setIsScheduling(true);

			// Combine date and time
			const scheduledDateTime = new Date(date);
			scheduledDateTime.setHours(time.getHours(), time.getMinutes(), 0);

			// Ensure the scheduled time is in the future
			const now = new Date();
			if (scheduledDateTime <= now) {
				toast.error("Please select a future date and time");
				setIsScheduling(false);
				return;
			}

			const response = await scheduleCampaign(
				campaignId,
				scheduledDateTime.toISOString()
			);
			if (response.status === 200) {
				toast.success("Campaign scheduled successfully");
				onSuccess();
				onOpenChange(false);
			} else {
				toast.error(response.message || "Failed to schedule campaign");
			}
		} catch (error) {
			console.error("Error scheduling campaign:", error);

			toast.error("An error occurred while scheduling the campaign");
		} finally {
			setIsScheduling(false);
		}
	};

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[425px]">
				<motion.div
					variants={dialogVariants}
					initial="hidden"
					animate="visible"
					exit="exit"
				>
					<DialogHeader>
						<DialogTitle>Schedule Campaign</DialogTitle>
					</DialogHeader>

					<div className="space-y-4 py-4">
						<div className="space-y-2">
							<Label>Select Date</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!date && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{date ? format(date, "PPP") : <span>Pick a date</span>}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={date}
										onSelect={setDate}
										initialFocus
										disabled={(date) => date < new Date()}
									/>
								</PopoverContent>
							</Popover>
						</div>

						<div className="space-y-2">
							<Label>Select Time</Label>
							<div className="flex items-center space-x-2">
								<Button
									variant="outline"
									className="w-full justify-start text-left font-normal"
									disabled
								>
									<Clock className="mr-2 h-4 w-4" />
									{format(time, "h:mm a")}
								</Button>
								<TimePickerDemo setTime={setTime} time={time} />
							</div>
						</div>
					</div>

					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => onOpenChange(false)}
							disabled={isScheduling}
						>
							Cancel
						</Button>
						<Button
							onClick={handleSchedule}
							disabled={isScheduling}
							className="bg-orange-500 hover:bg-orange-600"
						>
							{isScheduling ? (
								<div className="flex items-center">
									<svg
										className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<circle
											className="opacity-25"
											cx="12"
											cy="12"
											r="10"
											stroke="currentColor"
											strokeWidth="4"
										></circle>
										<path
											className="opacity-75"
											fill="currentColor"
											d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
										></path>
									</svg>
									Scheduling...
								</div>
							) : (
								"Schedule Campaign"
							)}
						</Button>
					</DialogFooter>
				</motion.div>
			</DialogContent>
		</Dialog>
	);
}
