"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Users, Video, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import toast from "react-hot-toast";

// Dummy data
const dummyProducts = [
	{
		id: "1",
		name: "Startup Toolkit",
		description:
			"Complete guide for early-stage startups with templates, checklists, and resources.",
		price: 0,
		isFree: true,
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1742447028/undefined/posts/images/silemdcierdlgcbsujul.webp",
		resources: 15,
		purchased: false,
	},
	{
		id: "2",
		name: "Growth Playbook",
		description:
			"Proven strategies for scaling your business from 0 to 100k users.",
		price: 999,
		isFree: false,
		image:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1742447028/undefined/posts/images/silemdcierdlgcbsujul.webp",
		resources: 8,
		purchased: true,
	},
];

const dummyServices = [
	{
		id: "1",
		type: "priorityDM",
		title: "Ask me Anything",
		description:
			"Need quick insights, fundraising advice, or pitch deck feedback but don't want to wait for a 1:1 session?",
		price: 200,
		responseTime: "1 day",
		tags: ["fundraising", "pitch deck review", "mentorship"],
	},
	{
		id: "2",
		type: "meeting",
		title: "1:1 Strategy Session",
		description:
			"Personal consultation for your startup challenges and growth strategies.",
		price: 500,
		duration: "60 mins",
		tags: ["strategy", "consultation", "growth"],
	},
];

const dummyEvents = [
	{
		id: "1",
		title: "Startup Pitch Night",
		description: "Present your startup idea to investors and get feedback.",
		date: "2024-01-25",
		time: "18:00",
		duration: "2 hours",
		price: 0,
		attendees: 45,
		maxAttendees: 100,
	},
	{
		id: "2",
		title: "Product Strategy Workshop",
		description: "Learn how to build products that customers love.",
		date: "2024-01-28",
		time: "14:00",
		duration: "3 hours",
		price: 299,
		attendees: 23,
		maxAttendees: 50,
	},
];

const dummyWebinars = [
	{
		id: "1",
		title: "Building Scalable SaaS Applications",
		description:
			"Learn the fundamentals of building and scaling SaaS products.",
		date: "2024-01-30",
		time: "15:00",
		duration: "90 mins",
		price: 199,
		attendees: 156,
	},
	{
		id: "2",
		title: "Fundraising 101",
		description:
			"Everything you need to know about raising capital for your startup.",
		date: "2024-02-05",
		time: "16:00",
		duration: "60 mins",
		price: 0,
		attendees: 89,
	},
];

export default function CommunityProducts() {
	const [activeTab, setActiveTab] = useState("products");

	const handlePurchase = (item) => {
		toast.success(`Processing purchase for ${item.name || item.title}`);
	};

	const handleJoinEvent = (event) => {
		toast.success(`You've registered for ${event.title}`);
	};

	const ProductCard = ({ product }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ y: -5 }}
			transition={{ duration: 0.2 }}
		>
			<Card className="h-full bg-[#11131a] border-[#11131a]/20">
				<div className="aspect-video bg-gray-800 rounded-t-lg relative overflow-hidden">
					{product.image && (
						<Image
							src={product.image}
							alt={product.name}
							fill
							className="object-cover"
						/>
					)}
					{product.image === null && (
						<div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-rose-500/5 flex items-center justify-center">
							<svg
								width="48"
								height="48"
								viewBox="0 0 24 24"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M14 3V7C14 7.26522 14.1054 7.51957 14.2929 7.70711C14.4804 7.89464 14.7348 8 15 8H19M14 3H7C6.46957 3 5.96086 3.21071 5.58579 3.58579C5.21071 3.96086 5 4.46957 5 5V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V8M14 3L19 8M10 9H7V11H10V9ZM10 13H7V15H10V13ZM10 17H7V19H10V17ZM17 9H14V11H17V9ZM17 13H14V15H17V13ZM17 17H14V19H17V17Z"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
						</div>
					)}
					{product.isFree && (
						<Badge className="absolute top-2 right-2 bg-[#9306ff] text-white">
							Free
						</Badge>
					)}
				</div>
				<CardContent className="p-4">
					<h3 className="font-semibold mb-2">{product.name}</h3>
					<p className="text-sm mb-3 line-clamp-2">{product.description}</p>
					<div className="flex items-center justify-between mb-3">
						<span className="text-sm">{product.resources} resources</span>
						<span className="font-semibold">
							{product.isFree ? "Free" : `₹${product.price}`}
						</span>
					</div>
					<Button
						className="w-full bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
						variant="default"
						onClick={() => handlePurchase(product)}
					>
						{product.purchased
							? "Access Resources"
							: product.isFree
							? "Get Free"
							: "Purchase"}
					</Button>
				</CardContent>
			</Card>
		</motion.div>
	);

	const ServiceCard = ({ service }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ y: -5 }}
			transition={{ duration: 0.2 }}
		>
			<Card className="h-full bg-[#11131a] border-[#11131a]/20">
				<CardHeader className="pb-2">
					<div className="flex items-start justify-between">
						<div>
							<CardTitle className="text-lg">{service.title}</CardTitle>
							<div className="flex items-center gap-2 mt-2">
								{service.type === "priorityDM" && (
									<MessageSquare className="h-4 w-4 text-[#9306ff]" />
								)}
								{service.type === "meeting" && (
									<Video className="h-4 w-4 text-[#9306ff]" />
								)}
								<span className="text-sm">
									{service.responseTime || service.duration}
								</span>
							</div>
						</div>
						<Badge variant="default" className="bg-[#9306ff]/20 text-[#9306ff]">
							₹{service.price}
						</Badge>
					</div>
				</CardHeader>
				<CardContent>
					<p className="text-sm mb-4">{service.description}</p>
					<div className="flex flex-wrap gap-1 mb-4">
						{service.tags.map((tag) => (
							<Badge
								key={tag}
								variant="secondary"
								className="text-xs bg-purple-800/20 text-[#9306ff]"
							>
								{tag}
							</Badge>
						))}
					</div>
					<Button
						onClick={() => handlePurchase(service)}
						className="w-full bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
					>
						{service.type === "priorityDM" ? "Ask Question" : "Book Session"}
					</Button>
				</CardContent>
			</Card>
		</motion.div>
	);

	const EventCard = ({ event }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ y: -5 }}
			transition={{ duration: 0.2 }}
		>
			<Card className="h-full bg-[#11131a] border-[#11131a]/20">
				<CardHeader className="pb-2">
					<div className="flex items-start justify-between">
						<div>
							<CardTitle className="text-lg">{event.title}</CardTitle>
							<div className="flex items-center gap-4 mt-2 text-sm">
								<div className="flex items-center gap-1">
									<Calendar className="h-4 w-4 text-[#9306ff]" />
									{new Date(event.date).toLocaleDateString()}
								</div>
								<div className="flex items-center gap-1">
									<Users className="h-4 w-4 text-[#9306ff]" />
									{event.attendees}/{event.maxAttendees}
								</div>
							</div>
						</div>
						<Badge variant="default" className="bg-[#9306ff]/20 text-[#9306ff]">
							{event.price === 0 ? "Free" : `₹${event.price}`}
						</Badge>
					</div>
				</CardHeader>
				<CardContent>
					<p className="text-sm mb-4">{event.description}</p>
					<div className="text-sm mb-4">Duration: {event.duration}</div>
					<Button
						onClick={() => handleJoinEvent(event)}
						className="w-full bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
					>
						Register Now
					</Button>
				</CardContent>
			</Card>
		</motion.div>
	);

	const WebinarCard = ({ webinar }) => (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			whileHover={{ y: -5 }}
			transition={{ duration: 0.2 }}
		>
			<Card className="h-full bg-[#11131a] border-[#11131a]/20">
				<CardHeader className="pb-2">
					<div className="flex items-start justify-between">
						<div>
							<CardTitle className="h-14 text-lg">{webinar.title}</CardTitle>
							<div className="flex items-center gap-4 mt-2 text-sm">
								<div className="flex items-center gap-1">
									<Calendar className="h-4 w-4 text-[#9306ff]" />
									{new Date(webinar.date).toLocaleDateString()}
								</div>
								<div className="flex items-center gap-1">
									<Users className="h-4 w-4 text-[#9306ff]" />
									{webinar.attendees} joined
								</div>
							</div>
						</div>
						<Badge variant="default" className="bg-[#9306ff]/20 text-[#9306ff]">
							{webinar.price === 0 ? "Free" : `₹${webinar.price}`}
						</Badge>
					</div>
				</CardHeader>
				<CardContent>
					<p className="text-sm mb-4">{webinar.description}</p>
					<div className="text-sm mb-4">Duration: {webinar.duration}</div>
					<Button
						className="w-full bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:opacity-90 cursor-pointer"
						onClick={() => handleJoinEvent(webinar)}
					>
						Join Webinar
					</Button>
				</CardContent>
			</Card>
		</motion.div>
	);

	return (
		<div className="space-y-6">
			<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
				<TabsList className="w-full max-w-2xl mx-auto grid grid-cols-5">
					<TabsTrigger
						value="products"
						className="data-[state=active]:bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:text-purple-500 data-[state=active]:text-white cursor-pointer rounded-full"
					>
						Products
					</TabsTrigger>
					<TabsTrigger
						value="services"
						className="data-[state=active]:bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:text-purple-500 data-[state=active]:text-white cursor-pointer rounded-full"
					>
						Priority DMs
					</TabsTrigger>
					<TabsTrigger
						value="meetings"
						className="data-[state=active]:bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:text-purple-500 data-[state=active]:text-white cursor-pointer rounded-full"
					>
						Meetings
					</TabsTrigger>
					<TabsTrigger
						value="events"
						className="data-[state=active]:bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:text-purple-500 data-[state=active]:text-white cursor-pointer rounded-full"
					>
						Events
					</TabsTrigger>
					<TabsTrigger
						value="webinars"
						className="data-[state=active]:bg-linear-to-r from-[#fd5901] to-[#9306ff] hover:text-purple-500 data-[state=active]:text-white cursor-pointer rounded-full"
					>
						Webinars
					</TabsTrigger>
				</TabsList>

				<TabsContent value="products" className="space-y-6 mt-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{dummyProducts.map((product) => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				</TabsContent>

				<TabsContent value="services" className="space-y-6 mt-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{dummyServices
							.filter((s) => s.type === "priorityDM")
							.map((service) => (
								<ServiceCard key={service.id} service={service} />
							))}
					</div>
				</TabsContent>

				<TabsContent value="meetings" className="space-y-6 mt-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{dummyServices
							.filter((s) => s.type === "meeting")
							.map((service) => (
								<ServiceCard key={service.id} service={service} />
							))}
					</div>
				</TabsContent>

				<TabsContent value="events" className="space-y-6 mt-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{dummyEvents.map((event) => (
							<EventCard key={event.id} event={event} />
						))}
					</div>
				</TabsContent>

				<TabsContent value="webinars" className="space-y-6 mt-6">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{dummyWebinars.map((webinar) => (
							<WebinarCard key={webinar.id} webinar={webinar} />
						))}
					</div>
				</TabsContent>
			</Tabs>
		</div>
	);
}
