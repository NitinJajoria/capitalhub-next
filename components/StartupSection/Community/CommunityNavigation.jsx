"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Compass, PlusCircle } from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
	{
		href: "/community/my-communities",
		label: "My Communities",
		icon: Users,
	},
	{
		href: "/community/explore",
		label: "Explore",
		icon: Compass,
	},
	{
		href: "/community/create",
		label: "Create Community",
		icon: PlusCircle,
	},
];

export default function CommunityNavigation() {
	const pathname = usePathname();

	return (
		<nav className="mb-8">
			<div className="flex flex-wrap gap-2">
				{navItems.map((item) => {
					const Icon = item.icon;
					const isActive = pathname === item.href;

					return (
						<Link key={item.href} href={item.href}>
							<motion.div
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								className={cn(
									"flex items-center gap-2 px-4 py-2 rounded-lg transition-colors",
									isActive
										? "bg-primary text-primary-foreground"
										: "bg-card hover:bg-accent"
								)}
							>
								<Icon className="h-4 w-4" />
								<span className="text-sm font-medium">{item.label}</span>
							</motion.div>
						</Link>
					);
				})}
			</div>
		</nav>
	);
}
