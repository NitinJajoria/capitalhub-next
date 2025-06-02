"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff, User } from "lucide-react";

export default function ProfileNavigation() {
	const router = useRouter();
	const { type, username } = useParams();
	const [selectedUser, setSelectedUser] = useState(username || "nitin-kumar");

	const users = [
		{ value: "nitin-kumar", label: "Nitin Kumar (Developer)" },
		{ value: "sarah-investor", label: "Sarah Johnson (Investor)" },
	];

	const handleUserChange = (newUser) => {
		setSelectedUser(newUser);
		router.push(`/profile/${type}/${newUser}`);
	};

	const toggleProfileType = () => {
		const newType = type === "public" ? "private" : "public";
		router.push(`/profile/${newType}/${username}`);
	};

	return (
		<div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-card/80 backdrop-blur-sm border rounded-lg p-2 shadow-lg">
			<Select value={selectedUser} onValueChange={handleUserChange}>
				<SelectTrigger className="w-48">
					<User className="h-4 w-4 mr-2" />
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{users.map((user) => (
						<SelectItem key={user.value} value={user.value}>
							{user.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<Button
				variant={type === "private" ? "default" : "outline"}
				size="sm"
				onClick={toggleProfileType}
				className="flex items-center gap-2"
			>
				{type === "private" ? (
					<EyeOff className="h-4 w-4" />
				) : (
					<Eye className="h-4 w-4" />
				)}
				{type === "private" ? "Private" : "Public"}
			</Button>
		</div>
	);
}
