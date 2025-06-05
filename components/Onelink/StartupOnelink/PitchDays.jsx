import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogDescription,
	DialogFooter,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
	Video as VideoIcon,
	Calendar,
	Clock as ClockIcon,
	Tag as TagIcon,
	Play as PlayIcon,
	AlertCircle as AlertCircleIcon,
	Loader,
	IndianRupee as IndianRupeeIcon,
} from "lucide-react";

const PitchDays = () => {
	const [pitchDays, setPitchDays] = useState([]);
	const [loading, setLoading] = useState(true);
	const [selectedWebinar, setSelectedWebinar] = useState(null);
	const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

	// Mock data - replace with actual API call
	useEffect(() => {
		const mockData = [
			{
				id: 1,
				title: "Birthday Celebration",
				description:
					"Testing pitch day event with exciting opportunities for investors and startups to connect.",
				date: "2025-01-01T18:00:00Z",
				startTime: "2025-01-01T18:00:00Z",
				duration: 45,
				webinarType: "Pitch Day",
				price: 99,
				discount: 10,
				link: "https://example.com/webinar1",
			},
			{
				id: 2,
				title: "Startup Showcase",
				description:
					"Join us for an exciting showcase of innovative startups presenting their business ideas to potential investors.",
				date: "2025-01-02T14:00:00Z",
				startTime: "2025-01-02T14:00:00Z",
				duration: 60,
				webinarType: "Demo Day",
				price: 0,
				discount: 0,
				link: "https://example.com/webinar2",
			},
			{
				id: 3,
				title: "Tech Innovations Summit",
				description:
					"Discover the latest in technology innovations with presentations from leading tech startups.",
				date: "2025-01-03T16:00:00Z",
				startTime: "2025-01-03T16:00:00Z",
				duration: 90,
				webinarType: "Summit",
				price: 199,
				discount: 20,
				link: "https://example.com/webinar3",
			},
		];

		// Simulate API call
		setTimeout(() => {
			setPitchDays(mockData);
			setLoading(false);
		}, 1500);
	}, []);

	const discountedPrice = (webinar) => {
		return (webinar.price * (1 - webinar.discount / 100)).toFixed(0);
	};

	const handleJoinClick = (webinar) => {
		if (webinar.price > 0) {
			setSelectedWebinar(webinar);
			setIsPaymentModalOpen(true);
		} else {
			window.open(webinar.link, "_blank", "noopener,noreferrer");
		}
	};

	const handlePaymentProceed = () => {
		setIsPaymentModalOpen(false);
		// Simulate payment processing
		setTimeout(() => {
			window.open(selectedWebinar.link, "_blank", "noopener,noreferrer");
		}, 1000);
	};

	const now = new Date();
	const groupedByDate = pitchDays.reduce((acc, item) => {
		const dateKey = new Date(item.date).toDateString();
		if (!acc[dateKey]) acc[dateKey] = [];
		acc[dateKey].push(item);
		return acc;
	}, {});

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				duration: 0.6,
				staggerChildren: 0.1,
			},
		},
	};

	const dateVariants = {
		hidden: { opacity: 0, x: -50 },
		visible: {
			opacity: 1,
			x: 0,
			transition: { duration: 0.5 },
		},
	};

	const cardVariants = {
		hidden: { opacity: 0, y: 30 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.4 },
		},
		hover: {
			y: -5,
			scale: 1.02,
			transition: { duration: 0.2 },
		},
	};

	if (loading) {
		return (
			<div className="min-h-[400px] flex items-center justify-center">
				<motion.div
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5 }}
					className="text-center"
				>
					<Loader className="h-12 w-12 text-orange-400 animate-spin mx-auto mb-4" />
					<p className="text-white text-lg">Loading Pitch Days...</p>
				</motion.div>
			</div>
		);
	}

	return (
		<div className="p-8">
			<motion.div
				initial={{ opacity: 0, y: -30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				className="mb-6"
			>
				<h1 className="text-3xl font-bold text-white">Pitch Days</h1>
				{/* <p className="text-gray-300 text-lg">
					Connect with innovative startups and investment opportunities
				</p> */}
			</motion.div>

			<motion.div
				variants={containerVariants}
				initial="hidden"
				animate="visible"
				className="space-y-8"
			>
				{Object.entries(groupedByDate).map(([date, events]) => (
					<motion.div key={date} variants={dateVariants} className="space-y-6">
						<div className="flex items-center gap-3 mb-6">
							<div className="h-4 w-4 bg-orange-500 rounded-full"></div>
							<h2 className="text-2xl font-semibold text-white flex items-center gap-2">
								<Calendar className="h-6 w-6 text-orange-400" />
								{new Date(date)
									.toLocaleDateString("en-US", {
										weekday: "short",
										month: "short",
										day: "numeric",
										year: "numeric",
									})
									.toUpperCase()}
							</h2>
						</div>

						<div className="space-y-4">
							{events.map((event, index) => {
								const isPast = new Date(event.date) < now;
								return (
									<motion.div
										key={event.id}
										variants={cardVariants}
										whileHover="hover"
										className="relative"
									>
										<div className="flex gap-4">
											<div className="flex flex-col items-center">
												<div className="text-orange-300 font-mono text-sm bg-orange-900/30 px-3 py-1 rounded-full">
													{new Date(event.startTime).toLocaleTimeString([], {
														hour: "2-digit",
														minute: "2-digit",
													})}
												</div>
												{index < events.length - 1 && (
													<div className="w-px bg-orange-500/30 h-16 mt-4"></div>
												)}
											</div>

											<Card
												className={`flex-1 ${
													isPast
														? "bg-[var(--background-primary)] border-white/20"
														: "bg-[var(--background-secondary)] border-orange-500/30"
												} backdrop-blur-md transition-all duration-300`}
											>
												<CardHeader className="pb-3">
													<div className="flex items-start justify-between">
														<div>
															<CardTitle
																className={`text-xl ${
																	isPast ? "text-gray-400" : "text-white"
																}`}
															>
																{event.title}
															</CardTitle>
															<CardDescription
																className={`mt-2 ${
																	isPast ? "text-gray-500" : "text-gray-300"
																}`}
															>
																{event.description}
															</CardDescription>
														</div>
														{isPast && (
															<Badge
																variant="destructive"
																className="bg-red-900/50 text-red-300"
															>
																Expired
															</Badge>
														)}
													</div>
												</CardHeader>

												<CardContent>
													<div className="flex items-center gap-4 mb-4 text-sm">
														<div
															className={`flex items-center gap-1 ${
																isPast ? "text-gray-500" : "text-gray-300"
															}`}
														>
															<ClockIcon className="h-4 w-4" />
															{event.duration} mins
														</div>
														<div className="w-1 h-1 bg-gray-500 rounded-full"></div>
														<div
															className={`flex items-center gap-1 ${
																isPast ? "text-gray-500" : "text-gray-300"
															}`}
														>
															<TagIcon className="h-4 w-4" />
															{event.webinarType}
														</div>
													</div>

													<div className="flex items-center justify-between">
														<div className="flex items-center gap-2">
															{event.price === 0 ? (
																<Badge className="bg-green-900/50 text-green-300 hover:bg-green-900/60">
																	Free
																</Badge>
															) : (
																<Badge className="bg-orange-900/50 text-orange-300 hover:bg-orange-900/60 flex items-center gap-1">
																	<IndianRupeeIcon className="h-3 w-3" />
																	{discountedPrice(event)}
																	{event.discount > 0 && (
																		<span className="line-through text-xs opacity-60 ml-1">
																			₹{event.price}
																		</span>
																	)}
																</Badge>
															)}
															{event.discount > 0 && (
																<Badge className="bg-red-900/50 text-red-300">
																	{event.discount}% OFF
																</Badge>
															)}
														</div>

														<Button
															onClick={() => handleJoinClick(event)}
															disabled={isPast}
															className={`${
																isPast
																	? "bg-gray-700 text-gray-400 cursor-not-allowed"
																	: "bg-gradient-to-r from-orange-600 to-blue-600 hover:from-orange-700 hover:to-blue-700"
															} transition-all duration-300`}
														>
															<VideoIcon className="h-4 w-4 mr-2" />
															{isPast ? "Expired" : "Join"}
														</Button>
													</div>
												</CardContent>
											</Card>
										</div>
									</motion.div>
								);
							})}
						</div>
					</motion.div>
				))}
			</motion.div>

			{pitchDays.length === 0 && !loading && (
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-center py-12"
				>
					<AlertCircleIcon className="h-16 w-16 text-gray-500 mx-auto mb-4" />
					<h3 className="text-xl font-semibold text-white mb-2">
						No Pitch Days Scheduled
					</h3>
					<p className="text-gray-400">Check back soon for upcoming events!</p>
				</motion.div>
			)}

			<AnimatePresence>
				{isPaymentModalOpen && selectedWebinar && (
					<Dialog
						open={isPaymentModalOpen}
						onOpenChange={setIsPaymentModalOpen}
					>
						<DialogContent className="bg-slate-800 border-slate-600 text-white">
							<motion.div
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.9 }}
								transition={{ duration: 0.2 }}
							>
								<DialogHeader>
									<DialogTitle className="flex items-center gap-2">
										<IndianRupeeIcon className="h-5 w-5 text-green-400" />
										Complete Payment
									</DialogTitle>
									<DialogDescription className="text-gray-300">
										Join "{selectedWebinar.title}" by completing the payment
										process.
									</DialogDescription>
								</DialogHeader>

								<div className="py-6">
									<div className="bg-slate-700/50 rounded-lg p-4 space-y-3">
										<div className="flex justify-between">
											<span className="text-gray-300">Event:</span>
											<span className="font-medium">
												{selectedWebinar.title}
											</span>
										</div>
										<div className="flex justify-between">
											<span className="text-gray-300">Duration:</span>
											<span>{selectedWebinar.duration} minutes</span>
										</div>
										<div className="flex justify-between">
											<span className="text-gray-300">Type:</span>
											<span>{selectedWebinar.webinarType}</span>
										</div>
										<hr className="border-slate-600" />
										<div className="flex justify-between items-center text-lg font-semibold">
											<span>Total Amount:</span>
											<div className="flex items-center gap-2">
												{selectedWebinar.discount > 0 && (
													<span className="line-through text-gray-400 text-sm">
														₹{selectedWebinar.price}
													</span>
												)}
												<span className="text-green-400">
													₹{discountedPrice(selectedWebinar)}
												</span>
											</div>
										</div>
									</div>

									<Alert className="mt-4 bg-blue-900/20 border-blue-600/30">
										<AlertCircleIcon className="h-4 w-4 text-blue-400" />
										<AlertDescription className="text-blue-200">
											You'll receive the webinar link after successful payment
											completion.
										</AlertDescription>
									</Alert>
								</div>

								<DialogFooter className="gap-2">
									<Button
										variant="outline"
										onClick={() => setIsPaymentModalOpen(false)}
										className="border-slate-600 text-white hover:bg-slate-700"
									>
										Cancel
									</Button>
									<Button
										onClick={handlePaymentProceed}
										className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
									>
										<PlayIcon className="h-4 w-4 mr-2" />
										Proceed to Payment
									</Button>
								</DialogFooter>
							</motion.div>
						</DialogContent>
					</Dialog>
				)}
			</AnimatePresence>
		</div>
	);
};

export default PitchDays;
