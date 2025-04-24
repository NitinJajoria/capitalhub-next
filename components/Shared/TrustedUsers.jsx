"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";
import Avatar4 from "@/public/Images/avatars/Avatar4.png";
import Avatar5 from "@/public/Images/avatars/Avatar5.png";

export default function TrustedUsers({
	userCount = "30 Crores",
	countColor = "text-orange-500",
	className = "",
	containerStyle = "bg-black/40 rounded-full",
	animationDelay = 0,
}) {
	// Default avatars imported directly in the component
	const defaultAvatars = [Avatar1, Avatar2, Avatar3, Avatar4, Avatar5];

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.6,
				ease: [0.22, 1, 0.36, 1],
				delay: animationDelay,
			},
		},
	};

	const floatAnimation = {
		y: [-3, 3, -3],
		transition: {
			duration: 3,
			repeat: Infinity,
			repeatType: "loop",
			ease: "easeInOut",
		},
	};

	return (
		<motion.div
			className={`flex items-center justify-center p-2 ${containerStyle} ${className}`}
			variants={containerVariants}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true }}
			animate={floatAnimation}
		>
			{/* Avatar images */}
			<div className="flex -space-x-2">
				{defaultAvatars.map((avatar, i) => (
					<Avatar key={i} className="border-2 border-white w-10 h-10">
						<AvatarImage src={avatar.src} alt={`User ${i + 1}`} />
						<AvatarFallback>U{i + 1}</AvatarFallback>
					</Avatar>
				))}
			</div>

			{/* User count text */}
			<motion.div
				className="ml-4 text-sm"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: animationDelay + 0.3, duration: 0.5 }}
			>
				<span>Trusted by </span>
				<span className={`font-semibold ${countColor}`}>{userCount}</span>
				<span> User's</span>
			</motion.div>
		</motion.div>
	);
}
