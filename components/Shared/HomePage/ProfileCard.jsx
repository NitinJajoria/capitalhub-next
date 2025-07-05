"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CheckCircle, Shield } from "lucide-react";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import GoldenTick from "@/public/Images/HomeFeed/GoldenTick.svg";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function ProfileCard({ pageTheme = "startup" }) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";
	const { fullName, profilePic, isSubscribed, email, designation } =
		useCurrentUserData();
	const { currentSection } = useCurrentSection();

	return (
		<motion.div
			className="bg-[var(--background-tertiary)] rounded-lg overflow-hidden"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			<div className="px-4 py-8 text-center">
				<div className="flex justify-center mb-2">
					<Avatar className="h-[100px] w-[100px] border-2 border-amber-400">
						<AvatarImage src={profilePic ? profilePic : Avatar1.src} />
						<AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
					</Avatar>
				</div>

				<div className="space-y-1">
					<div className="flex items-center justify-center gap-1">
						<h2 className="text-xl font-bold">{fullName}</h2>
						{isSubscribed && (
							<Image src={GoldenTick} alt="GoldenTick" width={20} height={20} />
						)}
						<Shield className="h-4 w-4 text-muted-foreground" />
					</div>
					<p className="text-sm text-muted-foreground">{email}</p>
					<p className="text-sm text-muted-foreground">{designation}</p>
				</div>

				<div className="grid grid-cols-1 gap-4 mt-4">
					<Link
						href={
							currentSection === "startup"
								? "/startup/manage-profile"
								: "/investor/manage-profile"
						}
						className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 cursor-pointer rounded-lg`}
					>
						<Button
							className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 cursor-pointer`}
						>
							View Profile
						</Button>
					</Link>

					<Link
						href={
							currentSection === "startup"
								? "/startup/accounts"
								: "/investor/accounts"
						}
						className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 cursor-pointer rounded-lg`}
					>
						<Button
							className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 cursor-pointer`}
						>
							Manage Account
						</Button>
					</Link>
				</div>
			</div>
		</motion.div>
	);
}
