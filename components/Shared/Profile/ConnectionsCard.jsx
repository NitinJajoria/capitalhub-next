"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Users } from "lucide-react";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function ConnectionsCard({ connections }) {
	const { highlightColor } = useCurrentSection();

	return (
		<Card className="bg-[var(--background-primary)] border-white/20 backdrop-blur-sm">
			<CardHeader>
				<div className="flex items-center justify-between">
					<h2 className="text-xl font-semibold">Recent Connections</h2>
					<div className="flex items-center gap-1 text-sm text-gray-400">
						<Users className="w-4 h-4" />
						{connections.length}
					</div>
				</div>
			</CardHeader>
			<CardContent>
				{connections.length > 0 ? (
					<div className="grid grid-cols-2 gap-4">
						{connections.map((connection, index) => (
							<motion.div
								key={connection.userId || index}
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ delay: index * 0.1 }}
								className="bg-[var(--background-secondary)] rounded-lg p-4 text-center space-y-3"
							>
								<Avatar className="w-16 h-16 mx-auto">
									<AvatarImage src={connection.profilePicture} />
									<AvatarFallback className="bg-[var(--background-tertiary)]">
										{connection.firstName?.[0] || "U"}
										{connection.lastName?.[0] || "R"}
									</AvatarFallback>
								</Avatar>
								<div>
									<h4 className="font-semibold text-sm">
										{connection.firstName && connection.lastName
											? `${connection.firstName} ${connection.lastName}`
											: "Unknown User"}
									</h4>
									<p className="text-xs">
										{connection.designation || "No role specified"}
									</p>
								</div>
								<Button
									size="sm"
									className={`w-full bg-${highlightColor}-600 hover:bg-${highlightColor}-700`}
								>
									<MessageCircle className="w-4 h-4 mr-1" />
									Message
								</Button>
							</motion.div>
						))}
					</div>
				) : (
					<div className="text-center py-8">
						<Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
						<h3 className="font-medium text-gray-300 mb-1">
							No Connections Yet
						</h3>
						<p className="text-sm text-gray-500">
							Start connecting with other professionals to grow your network.
						</p>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
