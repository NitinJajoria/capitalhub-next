"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const daysOfWeek = [
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday",
	"Sunday",
];

const timeSlots = Array.from({ length: 24 }, (_, i) => {
	const hour = i.toString().padStart(2, "0");
	return `${hour}:00`;
});

export default function AvailabilityPage() {
	const { currentSection, highlightColor } = useCurrentSection();
	const [availability, setAvailability] = useState(
		daysOfWeek.map((day) => ({
			day,
			enabled: false,
			startTime: "09:00",
			endTime: "17:00",
		}))
	);
	const [minGap, setMinGap] = useState(15);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setLoading(false);
		}, 1000);
	}, []);

	const handleDayToggle = (dayIndex) => {
		setAvailability((prev) =>
			prev.map((slot, index) =>
				index === dayIndex ? { ...slot, enabled: !slot.enabled } : slot
			)
		);
	};

	const handleTimeChange = (dayIndex, field, value) => {
		setAvailability((prev) =>
			prev.map((slot, index) =>
				index === dayIndex ? { ...slot, [field]: value } : slot
			)
		);
	};

	const handleSave = async () => {
		setSaving(true);
		// Simulate API call
		setTimeout(() => {
			setSaving(false);
			toast.success(
				"Availability saved!, Your availability settings have been updated."
			);
		}, 1000);
	};

	if (loading) {
		return (
			<div>
				<LoadingSpinner />
			</div>
		);
	}

	return (
		<div className="p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="h-fit max-w-3xl mx-auto flex flex-col space-y-6 bg-[var(--background-primary)] rounded-lg p-6"
			>
				<h1 className={`text-3xl font-bold text-${highlightColor}-500`}>
					Availability Settings
				</h1>

				<Card className="bg-[var(--background-secondary)] border-white/20">
					<CardHeader>
						<CardTitle>Weekly Schedule</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						{availability.map((slot, index) => (
							<motion.div
								key={slot.day}
								initial={{ opacity: 0, x: -20 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: index * 0.1 }}
								className="flex items-center gap-4 p-4 border border-white/20  bg-[var(--background-tertiary)] rounded-lg"
							>
								<div className="flex items-center space-x-2 min-w-[120px]">
									<Switch
										checked={slot.enabled}
										onCheckedChange={() => handleDayToggle(index)}
										className={`cursor-pointer ${
											slot.enabled ? `bg-${highlightColor}-500` : "bg-white"
										}`}
									/>
									<Label className="font-medium">{slot.day}</Label>
								</div>
								{slot.enabled && (
									<div className="flex items-center gap-4 flex-1">
										<div className="flex items-center gap-2">
											<Label className="text-sm">From:</Label>
											<Select
												value={slot.startTime}
												onValueChange={(value) =>
													handleTimeChange(index, "startTime", value)
												}
											>
												<SelectTrigger className="w-[130px] border-white/20 bg-[var(--background-secondary)]">
													<SelectValue />
												</SelectTrigger>
												<SelectContent className="border-white/20 bg-[var(--background-secondary)]">
													{timeSlots.map((time) => (
														<SelectItem key={time} value={time}>
															{time}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
										</div>

										<div className="flex items-center gap-2">
											<Label className="text-sm">To:</Label>
											<Select
												value={slot.endTime}
												onValueChange={(value) =>
													handleTimeChange(index, "endTime", value)
												}
											>
												<SelectTrigger className="w-[130px] border-white/20 bg-[var(--background-secondary)]">
													<SelectValue />
												</SelectTrigger>
												<SelectContent className="border-white/20 bg-[var(--background-secondary)]">
													{timeSlots.map((time) => (
														<SelectItem key={time} value={time}>
															{time}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
										</div>
									</div>
								)}
							</motion.div>
						))}
					</CardContent>
				</Card>

				<Card className="bg-[var(--background-secondary)] border-white/20">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Clock className="h-5 w-5" />
							Buffer Settings
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex items-center gap-4">
							<Label htmlFor="minGap">
								Minimum gap between meetings (minutes):
							</Label>
							<Input
								id="minGap"
								type="number"
								value={minGap}
								onChange={(e) => setMinGap(Number.parseInt(e.target.value))}
								min="0"
								step="5"
								className="w-24 border-white/20 bg-[var(--background-tertiary)]"
							/>
						</div>
					</CardContent>
				</Card>

				<Button
					onClick={handleSave}
					disabled={saving}
					className={`w-fit mx-auto  bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer  rounded-full`}
				>
					<Save className="h-4 w-4 mr-2" />
					{saving ? "Saving..." : "Save Availability"}
				</Button>
			</motion.div>
		</div>
	);
}
