"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePayments } from "@/components/StartupSection/Payments/PaymentsProvider.jsx";

export default function PaymentsFilters() {
	const { searchTerm, setSearchTerm, selectedFilter, setSelectedFilter } =
		usePayments();

	return (
		<Card className="bg-[var(--background-primary)] border-white/20">
			<CardContent className="p-4">
				<div className="flex flex-col md:flex-row gap-4 items-center justify-between">
					<div className="relative flex-1 max-w-md">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
						<Input
							placeholder="Search by name, email, phone, service..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="pl-10 bg-[var(--background-secondary)] border-white/20 text-white"
						/>
					</div>

					<div className="flex gap-2">
						<Button
							variant={selectedFilter === "all" ? "default" : "outline"}
							onClick={() => setSelectedFilter("all")}
							className={
								selectedFilter === "all"
									? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
									: "border-white/20 hover:bg-blue-700/50 cursor-pointer"
							}
						>
							All
						</Button>
						<Button
							variant={selectedFilter === "success" ? "default" : "outline"}
							onClick={() => setSelectedFilter("success")}
							className={
								selectedFilter === "success"
									? "bg-green-600 hover:bg-green-700 cursor-pointer"
									: "border-white/20 hover:bg-green-700/50 cursor-pointer"
							}
						>
							Success
						</Button>
						<Button
							variant={selectedFilter === "pending" ? "default" : "outline"}
							onClick={() => setSelectedFilter("pending")}
							className={
								selectedFilter === "pending"
									? "bg-yellow-600 hover:bg-yellow-700 cursor-pointer"
									: "border-white/20 hover:bg-yellow-700/50 cursor-pointer"
							}
						>
							Pending
						</Button>
						<Button
							variant={selectedFilter === "failed" ? "default" : "outline"}
							onClick={() => setSelectedFilter("failed")}
							className={
								selectedFilter === "failed"
									? "bg-red-600 hover:bg-red-700 cursor-pointer"
									: "border-white/20 hover:bg-red-700/50 cursor-pointer"
							}
						>
							Failed
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
