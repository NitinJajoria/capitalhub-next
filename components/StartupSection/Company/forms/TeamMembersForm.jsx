"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlusCircle, Trash2, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TeamMembersForm({ team = [], onChange }) {
	const [newMember, setNewMember] = useState({ name: "", role: "", image: "" });

	const handleAddMember = () => {
		if (newMember.name && newMember.role) {
			const updatedTeam = [
				...team,
				{
					...newMember,
					image: newMember.image || "/placeholder.svg?height=50&width=50",
				},
			];
			onChange(updatedTeam);
			setNewMember({ name: "", role: "", image: "" });
		}
	};

	const handleRemoveMember = (index) => {
		const updatedTeam = team.filter((_, i) => i !== index);
		onChange(updatedTeam);
	};

	const handleMemberChange = (e) => {
		const { name, value } = e.target;
		setNewMember((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	return (
		<div className="space-y-6">
			<div className="space-y-4">
				<AnimatePresence>
					{team.map((member, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, height: 0, overflow: "hidden" }}
							transition={{ duration: 0.2 }}
						>
							<Card className="p-4 flex items-center justify-between border-white/20 bg-[var(--background-tertiary)]">
								<div className="flex items-center space-x-3">
									<div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
										{member.image ? (
											<img
												src={member.image || "/placeholder.svg"}
												alt={member.name}
												className="w-full h-full object-cover"
											/>
										) : (
											<User className="h-6 w-6 text-muted-foreground" />
										)}
									</div>
									<div>
										<p className="font-medium">{member.name}</p>
										<p className="text-sm text-muted-foreground">
											{member.role}
										</p>
									</div>
								</div>
								<Button
									size="icon"
									variant="ghost"
									onClick={() => handleRemoveMember(index)}
									className="text-red-500 hover:text-red-700 hover:bg-red-100"
								>
									<Trash2 className="h-4 w-4" />
								</Button>
							</Card>
						</motion.div>
					))}
				</AnimatePresence>
			</div>

			<div className="space-y-4 border-t pt-4">
				<h3 className="text-sm font-medium">Add Team Member</h3>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div className="space-y-2">
						<Label htmlFor="name">Name</Label>
						<Input
							id="name"
							name="name"
							value={newMember.name}
							onChange={handleMemberChange}
							placeholder="John Doe"
							className="border-white/20 bg-[var(--background-tertiary)]"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="role">Role</Label>
						<Input
							id="role"
							name="role"
							value={newMember.role}
							onChange={handleMemberChange}
							placeholder="CEO & Founder"
							className="border-white/20 bg-[var(--background-tertiary)]"
						/>
					</div>
				</div>

				<div className="space-y-2">
					<Label htmlFor="image">Profile Image URL (optional)</Label>
					<Input
						id="image"
						name="image"
						value={newMember.image}
						onChange={handleMemberChange}
						placeholder="https://example.com/profile.jpg"
						className="border-white/20 bg-[var(--background-tertiary)]"
					/>
				</div>

				<Button
					type="button"
					onClick={handleAddMember}
					disabled={!newMember.name || !newMember.role}
					className="w-fit mx-auto cursor-pointer hover:bg-[var(--background-tertiary)]"
				>
					<PlusCircle className="mr-2 h-4 w-4" />
					Add Team Member
				</Button>
			</div>
		</div>
	);
}
