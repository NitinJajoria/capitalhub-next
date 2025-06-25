"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const TimeSlotPicker = ({ selectedTime, onTimeSelect, timeSlots }) => {
	const { currentSection, highlightColor } = useCurrentSection();
	return (
		<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
			<Card className="bg-[var(--background-primary)] border-none">
				<CardHeader>
					<CardTitle>Available Time Slots</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="grid grid-cols-3 gap-2">
						{timeSlots.map((time) => (
							<Button
								key={time}
								variant={selectedTime === time ? "default" : "outline"}
								size="sm"
								onClick={() => onTimeSelect(time)}
								className={`cursor-pointer border-none ${
									selectedTime === time
										? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
										: `bg-[var(--background-secondary)] hover:bg-${highlightColor}-500/50`
								}`}
							>
								{time}
							</Button>
						))}
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
};

export default TimeSlotPicker;
