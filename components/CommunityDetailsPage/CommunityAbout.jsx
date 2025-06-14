"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Building, Linkedin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function CommunityAbout({ community }) {
	const admin = community?.adminId;

	return (
		<div className="space-y-8">
			{/* Community Banner */}
			<div className="relative w-full h-80 overflow-hidden">
				<Image
					src={community?.banner_image || "/placeholder.svg"}
					alt="Community Banner"
					fill
					className="object-cover rounded-2xl"
				/>
			</div>

			{/* Community Logo and Name */}
			<div className="flex items-center gap-4 mb-8">
				<Avatar className="h-16 w-16">
					<AvatarImage src={community?.image || "/placeholder.svg"} />
					<AvatarFallback className="text-2xl font-bold">
						{community?.name?.charAt(0)}
					</AvatarFallback>
				</Avatar>
				<h1 className="text-2xl font-bold">{community?.name}</h1>
			</div>

			{/* About Community */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.1 }}
			>
				<h2 className="w-fit text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mb-4">
					About Community
				</h2>
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-6 space-y-4">
						<div className="prose prose-sm max-w-none text-gray-300">
							<p>
								An invite only Community of hustlers across India who are
								building the future.
							</p>
							<p>
								We need more Innovators, Entrepreneurs and Investor's under the
								same roof. To learn, build and scale with like minded crowd.
							</p>
							<p>
								An initiative by Capital HUB. A Networking platform built for
								startups and angel investors across India in
							</p>
							<p>Join and be a part of an amazing tribe</p>
							<p>
								Pitch your idea and get a chance to raise funds. 📧:{" "}
								<a
									href="mailto:investments@thecapitalhub.in"
									className="text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff]"
								>
									investments@thecapitalhub.in
								</a>
							</p>
						</div>
					</CardContent>
				</Card>
			</motion.div>

			{/* Community Admin */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
			>
				<h2 className="w-fit text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mb-4">
					Community Admin
				</h2>
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-6">
						<div className="flex flex-col items-center md:flex-row gap-6">
							<div className="flex-shrink-0">
								<Avatar className="h-24 w-24 object-contain">
									<AvatarImage
										src={admin?.profilePicture || "/placeholder.svg"}
									/>
									<AvatarFallback className="text-xl">
										{admin?.firstName?.charAt(0)}
										{admin?.lastName?.charAt(0)}
									</AvatarFallback>
								</Avatar>
							</div>

							<div className="flex-1 space-y-3">
								<div>
									<div className="flex items-center gap-2 mb-1">
										<h3 className="text-lg font-semibold">
											{admin?.firstName} {admin?.lastName}
										</h3>
										{admin?.linkedin && (
											<Button
												variant="ghost"
												size="sm"
												asChild
												className="text-blue-400 p-0 h-auto"
											>
												<a
													href={admin.linkedin}
													target="_blank"
													rel="noopener noreferrer"
												>
													<Linkedin className="h-4 w-4" />
												</a>
											</Button>
										)}
									</div>

									<div className="space-y-1 text-sm text-gray-400">
										<div className="flex items-center gap-2">
											<Building className="h-4 w-4" />
											<span>{admin?.company}</span>
										</div>
										<div className="flex items-center gap-2">
											<Badge
												variant="outline"
												className="bg-transparent border-gray-700"
											>
												{admin?.designation}
											</Badge>
										</div>
										<div className="flex items-center gap-2">
											<MapPin className="h-4 w-4" />
											<span>{admin?.location}</span>
										</div>
									</div>
								</div>

								<p className="text-sm leading-relaxed text-gray-300">
									{admin?.bio}
								</p>
							</div>
						</div>
					</CardContent>
				</Card>
			</motion.div>

			{/* Terms and Conditions */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.3 }}
			>
				<h2 className="w-fit text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mb-4">
					Terms and Conditions
				</h2>
				<Card className="bg-[#11131a] border-[#11131a]/20">
					<CardContent className="p-6">
						<ul className="space-y-2">
							{community?.terms_and_conditions?.map((term, index) => (
								<li key={index} className="flex items-center gap-2">
									<span className="text-base text-transparent bg-clip-text bg-linear-to-r from-[#fd5901] to-[#9306ff] mt-1">
										•
									</span>
									<span className="text-sm text-gray-300">{term}</span>
								</li>
							))}
						</ul>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
}
