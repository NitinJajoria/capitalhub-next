"use client";

import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const BookingForm = ({
	selectedDate,
	selectedTime,
	eventData,
	formData,
	setFormData,
	onSubmit,
	onBack,
}) => {
	const { currentSection, highlightColor } = useCurrentSection();
	const calculateDiscountedPrice = (price, discount) => {
		if (discount > 0) {
			return Math.round(price * (1 - discount / 100));
		}
		return price;
	};

	return (
		<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
			<Card className="bg-[var(--background-primary)] border-none">
				<CardHeader>
					<CardTitle>Booking Details</CardTitle>
					<Button
						variant="ghost"
						onClick={onBack}
						className="w-fit cursor-pointer bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)]"
					>
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back
					</Button>
				</CardHeader>
				<CardContent>
					<div className="flex flex-col justify-center space-y-4">
						<div className="space-y-2">
							<Label htmlFor="name">Name</Label>
							<Input
								id="name"
								value={formData.name}
								onChange={(e) =>
									setFormData((prev) => ({
										...prev,
										name: e.target.value,
									}))
								}
								required
								placeholder="Enter your name"
								className={`bg-[var(--background-secondary)] border-white/20 focus-visible:ring-${highlightColor}-500`}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="email">Email</Label>
							<Input
								id="email"
								type="email"
								value={formData.email}
								onChange={(e) =>
									setFormData((prev) => ({
										...prev,
										email: e.target.value,
									}))
								}
								required
								placeholder="Enter your email"
								className={`bg-[var(--background-secondary)] border-white/20 focus-visible:ring-${highlightColor}-500`}
							/>
						</div>

						<div className="space-y-2">
							<Label htmlFor="additionalInfo">Additional Information</Label>
							<Textarea
								id="additionalInfo"
								value={formData.additionalInfo}
								onChange={(e) =>
									setFormData((prev) => ({
										...prev,
										additionalInfo: e.target.value,
									}))
								}
								rows={3}
								placeholder="Enter any additional information"
								className={`bg-[var(--background-secondary)] border-white/20 focus-visible:ring-${highlightColor}-500 focus-visible:ring-1`}
							/>
						</div>

						<div className="border-t border-white/20 pt-4">
							<h4 className="font-medium mb-2">Booking Summary</h4>
							<div className="space-y-1 text-sm">
								<div className="flex justify-between">
									<span>Date:</span>
									<span>{selectedDate?.toLocaleDateString()}</span>
								</div>
								<div className="flex justify-between">
									<span>Time:</span>
									<span>{selectedTime}</span>
								</div>
								<div className="flex justify-between">
									<span>Duration:</span>
									<span>{eventData.event.duration} minutes</span>
								</div>
								<div className="flex justify-between font-medium">
									<span>Total:</span>
									<span>
										{eventData.event.price > 0
											? `₹${calculateDiscountedPrice(
													eventData.event.price,
													eventData.event.discount
											  )}`
											: "Free"}
									</span>
								</div>
							</div>
						</div>

						<Button
							type="button"
							onClick={onSubmit}
							className={`w-fit mx-auto bg-${highlightColor}-500 hover:bg-${highlightColor}-600 rounded-full cursor-pointer`}
						>
							{eventData.event.price > 0
								? "Schedule & Pay"
								: "Schedule Meeting"}
						</Button>
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
};

export default BookingForm;
