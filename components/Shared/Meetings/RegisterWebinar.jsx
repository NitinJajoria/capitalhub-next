"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Clock, Video, Users, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CelebrationAnimation from "@/components/StartupSection/Meeting/CelebrationAnimation.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Dummy data
const dummyWebinarData = {
	title: "Building Scalable SaaS Applications",
	description:
		"Learn how to build and scale SaaS applications from scratch using modern technologies and best practices.",
	date: "2024-01-25",
	startTime: "14:00",
	endTime: "15:30",
	duration: 90,
	price: 999,
	discount: 20,
	image:
		"https://thecapitalhub.in/static/media/1 AsPGU1Q42C9lsVRoMg91Nw.2aa841960ef85135bd85.webp",
	host: {
		firstName: "Nitin",
		lastName: "Kumar",
		profilePicture: "/placeholder.svg?height=60&width=60",
	},
	joinedUsers: 45,
	meetingLink: "https://meet.google.com/webinar-link",
};

export default function RegisterWebinar() {
	const { currentSection, highlightColor } = useCurrentSection();
	const params = useParams();
	const router = useRouter();
	const [loading, setLoading] = useState(true);
	const [webinarData, setWebinarData] = useState(null);
	const [isRegistered, setIsRegistered] = useState(false);
	const [showCelebration, setShowCelebration] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		mobile: "",
	});
	const [isFormValid, setIsFormValid] = useState(false);

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setWebinarData(dummyWebinarData);
			setLoading(false);
		}, 1000);
	}, []);

	useEffect(() => {
		const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
		const isValid =
			formData.name.trim().length >= 3 &&
			validateEmail(formData.email.trim()) &&
			/^[0-9]{10}$/.test(formData.mobile);

		setIsFormValid(isValid);
	}, [formData]);

	const calculateDiscountedPrice = (price, discount) => {
		if (discount > 0) {
			return Math.round(price * (1 - discount / 100));
		}
		return price;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!isFormValid) {
			toast("Please fill all fields correctly");
			return;
		}

		// Simulate registration
		setTimeout(() => {
			setIsRegistered(true);
			setShowCelebration(true);
			toast("You have been registered for the webinar.");
		}, 1000);
	};

	const handleJoinMeeting = () => {
		window.open(webinarData.meetingLink, "_blank");
	};

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return {
			month: date.toLocaleDateString("en", { month: "short" }),
			day: date.getDate(),
			year: date.getFullYear(),
		};
	};

	if (loading) {
		return <LoadingSpinner />;
	}

	return (
		<div className="min-h-screen">
			<div className="p-8">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
				>
					<Button
						variant="ghost"
						onClick={() => router.back()}
						className="w-fit mb-4 cursor-pointer bg-[var(--background-primary)] hover:bg-[var(--background-secondary)]"
					>
						<ArrowLeft className="h-4 w-4 mr-2" />
						Back
					</Button>

					<div className="grid lg:grid-cols-2 gap-8">
						{/* Left Panel - Webinar Details */}
						<div className="space-y-6">
							<Card className="bg-[var(--background-primary)] border-none">
								<CardHeader>
									<div className="flex items-center gap-3 mb-4">
										<span className="text-2xl">😊</span>
										<div>
											<span className="font-semibold">
												{webinarData.host.firstName} {webinarData.host.lastName}
											</span>
											<span className="text-muted-foreground ml-2">
												invites you to join!
											</span>
										</div>
									</div>

									<div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
										<img
											src={webinarData.image || "/placeholder.svg"}
											alt="Webinar"
											className="w-full h-full object-cover"
										/>
									</div>

									<CardTitle className="text-2xl">
										{webinarData.title}
									</CardTitle>
								</CardHeader>
							</Card>

							<Card className="bg-[var(--background-primary)] border-none">
								<CardContent className="p-6">
									<div className="grid grid-cols-2 gap-6">
										<div className="text-center bg-[var(--background-secondary)] text-primary-foreground rounded-lg p-4">
											<div className="pb-2">
												<div className="text-sm font-medium">
													{formatDate(webinarData.date).month}
												</div>
												<div className="text-2xl font-bold">
													{formatDate(webinarData.date).day}
												</div>
											</div>
											<div className="text-sm text-muted-foreground">
												{formatDate(webinarData.date).month}{" "}
												{formatDate(webinarData.date).day},{" "}
												{formatDate(webinarData.date).year}
											</div>
										</div>

										<div className="space-y-2">
											<div className="flex items-center gap-2 text-sm">
												<Clock className="h-4 w-4" />
												{webinarData.startTime} - {webinarData.endTime}
											</div>
											<div className="flex items-center gap-2 text-sm">
												<Calendar className="h-4 w-4" />
												{webinarData.duration} minutes
											</div>
											<div className="flex items-center gap-2 text-sm">
												<Video className="h-4 w-4" />
												Google Meet
											</div>
											<div className="flex items-center gap-2 text-sm">
												<Users className="h-4 w-4" />
												{webinarData.joinedUsers} joined
											</div>
										</div>
									</div>

									<div className="mt-6 pt-6 border-t border-white/20">
										<div className="flex items-center gap-2 mb-4">
											{webinarData.price > 0 ? (
												<div className="flex items-center gap-2">
													{webinarData.discount > 0 && (
														<Badge variant="outline" className="line-through">
															₹{webinarData.price}
														</Badge>
													)}
													<Badge className="text-lg px-3 py-1">
														₹
														{calculateDiscountedPrice(
															webinarData.price,
															webinarData.discount
														)}
													</Badge>
												</div>
											) : (
												<Badge
													variant="secondary"
													className="text-lg px-3 py-1"
												>
													Free
												</Badge>
											)}
										</div>

										<div className="prose prose-sm max-w-none">
											<p>{webinarData.description}</p>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>

						{/* Right Panel - Registration */}
						<div className="space-y-6">
							{isRegistered ? (
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
								>
									<Card className="bg-[var(--background-primary)] border-none">
										<CardContent className="text-center p-8">
											<div className="text-6xl mb-4">🎉</div>
											<h2 className="text-2xl font-bold mb-2">
												Registration Successful!
											</h2>
											<p className="text-muted-foreground mb-6">
												You have successfully registered for this webinar.
											</p>

											<div className="grid grid-cols-2 gap-4">
												<Button
													onClick={handleJoinMeeting}
													className={`w-full bg-${highlightColor}-500 hover:bg-${highlightColor}-600 rounded-full cursor-pointer`}
												>
													<Video className="h-4 w-4 mr-2" />
													Join Meeting
												</Button>

												<Button
													variant="outline"
													onClick={() => router.push("/startup/webinars")}
													className="w-full border-none bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] rounded-full cursor-pointer"
												>
													View My Webinars
												</Button>
											</div>
										</CardContent>
									</Card>
								</motion.div>
							) : (
								<Card className="bg-[var(--background-primary)] border-none">
									<CardHeader>
										<CardTitle>Register for Webinar</CardTitle>
										<p className="text-muted-foreground">
											Please fill in your details to proceed
										</p>
									</CardHeader>
									<CardContent>
										<form
											onSubmit={handleSubmit}
											className="flex flex-col space-y-4"
										>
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
													placeholder="Enter your name"
													required
													className="border-white/20 bg-[var(--background-secondary)]"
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
													placeholder="Enter your email"
													required
													className="border-white/20 bg-[var(--background-secondary)]"
												/>
											</div>

											<div className="space-y-2">
												<Label htmlFor="mobile">Mobile Number</Label>
												<Input
													id="mobile"
													type="tel"
													value={formData.mobile}
													onChange={(e) =>
														setFormData((prev) => ({
															...prev,
															mobile: e.target.value,
														}))
													}
													placeholder="Enter your mobile number"
													pattern="[0-9]{10}"
													required
													className="border-white/20 bg-[var(--background-secondary)]"
												/>
											</div>

											<Button
												type="submit"
												className={`w-fit mx-auto bg-${highlightColor}-500 hover:bg-${highlightColor}-600 rounded-full cursor-pointer disabled:bg-${highlightColor}-500/50 disabled:cursor-not-allowed`}
												disabled={!isFormValid}
											>
												Register Now
											</Button>
										</form>
									</CardContent>
								</Card>
							)}
						</div>
					</div>
				</motion.div>
			</div>

			{showCelebration && (
				<CelebrationAnimation
					title="Registration Successful! 🎉"
					subtitle="Welcome to the webinar!"
					onComplete={() => setShowCelebration(false)}
				/>
			)}
		</div>
	);
}
