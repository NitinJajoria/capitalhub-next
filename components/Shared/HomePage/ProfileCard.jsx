"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CheckCircle, Shield } from "lucide-react";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import GoldenTick from "@/public/Images/HomeFeed/GoldenTick.svg";

export default function ProfileCard({ pageTheme = "startup" }) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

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
						<AvatarImage src={Avatar1.src} />
						<AvatarFallback>NK</AvatarFallback>
					</Avatar>
				</div>

				<div className="space-y-1">
					<div className="flex items-center justify-center gap-1">
						<h2 className="text-xl font-bold">Nitin Kumar</h2>
						<Image src={GoldenTick} alt="GoldenTick" width={20} height={20} />
						<Shield className="h-4 w-4 text-muted-foreground" />
					</div>
					<p className="text-sm text-muted-foreground">
						nitinjajoria97@gmail.com
					</p>
					<p className="text-sm text-muted-foreground">Full Stack Developer</p>
				</div>

				<div className="grid grid-cols-1 gap-4 mt-4">
					<Button
						className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 cursor-pointer`}
					>
						View Profile
					</Button>
					<Button
						className={`w-full bg-${themeColor}-500 hover:bg-${themeColor}-600 cursor-pointer`}
					>
						Manage Account
					</Button>
				</div>
			</div>
		</motion.div>
	);
}
