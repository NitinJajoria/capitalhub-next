"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Calendar, Clock, Users, Video, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/StartupSection/Meeting/LoadingSpinner.jsx";
import CreateWebinarModal from "@/components/StartupSection/Meeting/CreateWebinarPopup.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

// Dummy data
const dummyWebinars = [
	{
		id: "1",
		title: "Building Scalable SaaS Applications",
		description: "Learn how to build and scale SaaS applications from scratch",
		date: "2024-01-20",
		startTime: "10:00 AM",
		duration: 90,
		price: 999,
		discount: 20,
		joinedUsers: 45,
		meetingLink: "https://meet.google.com/webinar-1",
		isExpired: false,
	},
	{
		id: "2",
		title: "AI in Modern Web Development",
		description: "Exploring the role of AI in modern web development practices",
		date: "2024-01-25",
		startTime: "2:00 PM",
		duration: 60,
		price: 0,
		discount: 0,
		joinedUsers: 23,
		meetingLink: "https://meet.google.com/webinar-2",
		isExpired: false,
	},
];

export default function Webinars() {
	const { currentSection, highlightColor } = useCurrentSection();
	const [webinars, setWebinars] = useState([]);
	const [loading, setLoading] = useState(true);
	const [isModalOpen, setIsModalOpen] = useState(false);

	useEffect(() => {
		// Simulate API call
		setTimeout(() => {
			setWebinars(dummyWebinars);
			setLoading(false);
		}, 1000);
	}, []);

	const handleDelete = (webinarId) => {
		setWebinars((prev) => prev.filter((webinar) => webinar.id !== webinarId));
		toast({
			title: "Webinar deleted",
			description: "Webinar has been successfully deleted.",
		});
	};

	const handleCreateWebinar = (webinarData) => {
		const newWebinar = {
			id: Date.now().toString(),
			...webinarData,
			joinedUsers: 0,
			meetingLink: "https://meet.google.com/new-webinar",
			isExpired: false,
		};
		setWebinars((prev) => [newWebinar, ...prev]);
		setIsModalOpen(false);
		toast({
			title: "Webinar created!",
			description: "Your webinar has been created successfully.",
		});
	};

	const calculateDiscountedPrice = (price, discount) => {
		if (discount > 0) {
			return Math.round(price * (1 - discount / 100));
		}
		return price;
	};

	if (loading) {
		return (
			<div>
				<LoadingSpinner />
			</div>
		);
	}

	return (
		<div className="h-[calc(100vh-65px)] p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="h-full space-y-6 bg-[var(--background-primary)] rounded-lg p-6"
			>
				<div className="flex justify-between items-center">
					<h1 className="text-3xl font-bold">Webinars</h1>
					<Button
						onClick={() => setIsModalOpen(true)}
						className={`bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
					>
						<Plus className="h-4 w-4 mr-2" />
						Create Webinar
					</Button>
				</div>

				{webinars.length === 0 ? (
					<div className="text-center py-12">
						<p className="text-muted-foreground">
							No webinars found. Create your first webinar!
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{webinars.map((webinar, index) => (
							<motion.div
								key={webinar.id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}
							>
								<Card className="h-full bg-[var(--background-secondary)] border-white/20">
									<CardHeader>
										<CardTitle className="text-xl">{webinar.title}</CardTitle>
										<p className="min-h-10 text-sm text-muted-foreground line-clamp-2">
											{webinar.description}
										</p>
									</CardHeader>

									<CardContent className="space-y-4">
										<div className="flex items-center gap-4 text-sm text-muted-foreground">
											<div className="flex items-center gap-1">
												<Calendar className="h-4 w-4" />
												{webinar.date}
											</div>
											<div className="flex items-center gap-1">
												<Clock className="h-4 w-4" />
												{webinar.duration} mins
											</div>
										</div>

										<div className="flex justify-between items-center">
											<div className="flex items-center gap-2">
												{webinar.price > 0 ? (
													<div className="flex items-center gap-2">
														{webinar.discount > 0 && (
															<Badge
																variant="outline"
																className="line-through bg-[var(--background-tertiary)] border-white/20"
															>
																₹{webinar.price}
															</Badge>
														)}
														<Badge
															variant="secondary"
															className="bg-[var(--background-tertiary)] border-white/20"
														>
															₹
															{calculateDiscountedPrice(
																webinar.price,
																webinar.discount
															)}
														</Badge>
													</div>
												) : (
													<Badge
														variant="secondary"
														className="bg-[var(--background-tertiary)] border-white/20"
													>
														Free
													</Badge>
												)}
											</div>

											<div className="flex items-center gap-1 text-sm text-muted-foreground">
												<Users className="h-4 w-4" />
												{webinar.joinedUsers} joined
											</div>
										</div>

										{webinar.isExpired && (
											<Badge variant="destructive">Expired</Badge>
										)}
									</CardContent>

									<CardFooter className="flex gap-2">
										<Button
											asChild
											disabled={webinar.isExpired}
											className={`w-fit bg-${highlightColor}-500 hover:bg-${highlightColor}-600 cursor-pointer`}
										>
											<a
												href={webinar.meetingLink}
												target="_blank"
												rel="noopener noreferrer"
											>
												<Video className="h-4 w-4 mr-1" />
												Join
											</a>
										</Button>
										<Button
											variant="destructive"
											size="sm"
											onClick={() => handleDelete(webinar.id)}
											className="cursor-pointer"
										>
											<Trash2 className="h-4 w-4" />
										</Button>
									</CardFooter>
								</Card>
							</motion.div>
						))}
					</div>
				)}
			</motion.div>

			<CreateWebinarModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleCreateWebinar}
			/>
		</div>
	);
}
