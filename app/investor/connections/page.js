"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";
import Avatar4 from "@/public/Images/avatars/Avatar4.png";
import Avatar5 from "@/public/Images/avatars/Avatar5.png";

const ConnectionCard = ({ connection, type, onAction }) => {
	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			transition={{ duration: 0.3 }}
			className="flex items-center justify-between py-4 border-b border-white/20"
		>
			<div className="flex items-center gap-4">
				<div className="h-12 w-12 flex items-center justify-center">
					{connection.avatar && (
						<motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
							<Avatar className="h-10 w-10 border cursor-pointer">
								<AvatarImage src={connection.avatar.src}></AvatarImage>
								<AvatarFallback>{connection.name}</AvatarFallback>
							</Avatar>
						</motion.div>
					)}
				</div>
				<div>
					<p className="font-medium text-white">{connection.name}</p>
					<p className="text-sm text-gray-400">{connection.title}</p>
					{(type === "received" || type === "sent") && connection.timeAgo && (
						<p className="text-xs text-gray-500 mt-1">{connection.timeAgo}</p>
					)}
				</div>
			</div>

			{type === "accepted" && (
				<Button
					variant="secondary"
					className="bg-gray-700 hover:bg-gray-600 text-white rounded-full"
					onClick={() => onAction(connection.id, "remove")}
				>
					Remove Connection
				</Button>
			)}

			{type === "sent" && (
				<Button
					variant="secondary"
					className="bg-gray-700 hover:bg-gray-600 text-white rounded-full"
					onClick={() => onAction(connection.id, "cancel")}
				>
					Cancel Request
				</Button>
			)}

			{type === "received" && (
				<div className="flex gap-2">
					<Button
						variant="secondary"
						className="bg-gray-700 hover:bg-gray-600 text-white rounded-full"
						onClick={() => onAction(connection.id, "ignore")}
					>
						Ignore
					</Button>
					<Button
						className="bg-lime-400 hover:bg-lime-500 text-black rounded-full"
						onClick={() => onAction(connection.id, "accept")}
					>
						Accept
					</Button>
				</div>
			)}
		</motion.div>
	);
};

// Skeleton loader for connections
const ConnectionCardSkeleton = () => {
	return (
		<div className="flex items-center justify-between py-4 border-b border-gray-800">
			<div className="flex items-center gap-4">
				<Skeleton className="h-12 w-12 rounded-full bg-gray-800" />
				<div>
					<Skeleton className="h-5 w-40 bg-gray-800 mb-2" />
					<Skeleton className="h-4 w-32 bg-gray-800" />
				</div>
			</div>
			<Skeleton className="h-10 w-36 rounded-full bg-gray-800" />
		</div>
	);
};

export default function Connections() {
	const [activeTab, setActiveTab] = useState("received");
	const [loading, setLoading] = useState(false);
	const [connections, setConnections] = useState({
		received: [
			{
				id: 1,
				name: "Vijay R",
				title: "",
				timeAgo: "3 weeks ago",
				avatar: Avatar1,
			},
			{
				id: 2,
				name: "Dhairya Jain",
				title: "Full Stack Developer",
				timeAgo: "4 months ago",
				avatar: Avatar2,
			},
			{
				id: 3,
				name: "Pramod Badiger",
				title: "Founder & CEO",
				timeAgo: "5 months ago",
				avatar: Avatar3,
			},
		],
		sent: [
			{
				id: 4,
				name: "Gopi Kadiyala",
				title: "Founder & CEO",
				timeAgo: "9 months ago",
				avatar: Avatar4,
			},
			{
				id: 5,
				name: "Purushotham Reddy",
				title: "Founder & CEO",
				timeAgo: "9 months ago",
				avatar: Avatar5,
			},
		],
		accepted: [
			{
				id: 6,
				name: "Pramod Badiger",
				title: "Founder & CEO",
				avatar: Avatar3,
			},
		],
	});

	const handleAction = (id, action) => {
		setLoading(true);

		// Simulate API call
		setTimeout(() => {
			switch (action) {
				case "accept":
					const acceptedConnection = connections.received.find(
						(conn) => conn.id === id
					);
					setConnections({
						...connections,
						received: connections.received.filter((conn) => conn.id !== id),
						accepted: [...connections.accepted, acceptedConnection],
					});
					break;
				case "ignore":
					setConnections({
						...connections,
						received: connections.received.filter((conn) => conn.id !== id),
					});
					break;
				case "cancel":
					setConnections({
						...connections,
						sent: connections.sent.filter((conn) => conn.id !== id),
					});
					break;
				case "remove":
					setConnections({
						...connections,
						accepted: connections.accepted.filter((conn) => conn.id !== id),
					});
					break;
				default:
					break;
			}
			setLoading(false);
		}, 600);
	};

	return (
		<div className="w-full flex justify-center p-6">
			<div className="w-[80dvw] bg-[#121212] rounded-xl p-6 text-white">
				<h2 className="text-2xl font-semibold mb-6">Manage Connections</h2>

				<Tabs
					defaultValue="received"
					value={activeTab}
					onValueChange={setActiveTab}
				>
					<TabsList className="mb-6 bg-transparent border-b border-white/20 w-full justify-start gap-6">
						<TabsTrigger
							value="received"
							className={`pb-2 px-0 data-[state=active]:border-b-2 data-[state=active]:border-lime-400 data-[state=active]:text-lime-400 rounded-none cursor-pointer`}
						>
							Received
						</TabsTrigger>
						<TabsTrigger
							value="sent"
							className={`pb-2 px-0 data-[state=active]:border-b-2 data-[state=active]:border-lime-400 data-[state=active]:text-lime-400 rounded-none cursor-pointer`}
						>
							Sent
						</TabsTrigger>
						<TabsTrigger
							value="accepted"
							className={`pb-2 px-0 data-[state=active]:border-b-2 data-[state=active]:border-lime-400 data-[state=active]:text-lime-400 rounded-none cursor-pointer`}
						>
							Accepted
						</TabsTrigger>
					</TabsList>

					<TabsContent value="received" className="mt-4">
						{loading ? (
							<>
								<ConnectionCardSkeleton />
								<ConnectionCardSkeleton />
							</>
						) : (
							<AnimatePresence>
								{connections.received.length > 0 ? (
									connections.received.map((connection) => (
										<ConnectionCard
											key={connection.id}
											connection={connection}
											type="received"
											onAction={handleAction}
										/>
									))
								) : (
									<motion.p
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										className="text-gray-400 py-4"
									>
										No connection requests received.
									</motion.p>
								)}
							</AnimatePresence>
						)}
					</TabsContent>

					<TabsContent value="sent" className="mt-4">
						{loading ? (
							<>
								<ConnectionCardSkeleton />
								<ConnectionCardSkeleton />
							</>
						) : (
							<AnimatePresence>
								{connections.sent.length > 0 ? (
									connections.sent.map((connection) => (
										<ConnectionCard
											key={connection.id}
											connection={connection}
											type="sent"
											onAction={handleAction}
										/>
									))
								) : (
									<motion.p
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										className="text-gray-400 py-4"
									>
										No connection requests sent.
									</motion.p>
								)}
							</AnimatePresence>
						)}
					</TabsContent>

					<TabsContent value="accepted" className="mt-4">
						{loading ? (
							<>
								<ConnectionCardSkeleton />
								<ConnectionCardSkeleton />
							</>
						) : (
							<AnimatePresence>
								{connections.accepted.length > 0 ? (
									connections.accepted.map((connection) => (
										<ConnectionCard
											key={connection.id}
											connection={connection}
											type="accepted"
											onAction={handleAction}
										/>
									))
								) : (
									<motion.p
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										className="text-gray-400 py-4"
									>
										No accepted connections.
									</motion.p>
								)}
							</AnimatePresence>
						)}
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
}
