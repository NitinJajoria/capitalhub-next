"use client";

import { useState } from "react";
import { Search, Filter, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function JobPortalHeader({ onSearch, onToggleSidebar }) {
	const [searchTerm, setSearchTerm] = useState("");
	const [location, setLocation] = useState("");
	const { highlightColor } = useCurrentSection();

	const highlightBgClass =
		highlightColor === "lime" ? "bg-lime-600" : "bg-orange-600";
	const highlightHoverClass =
		highlightColor === "lime" ? "hover:bg-lime-700" : "hover:bg-orange-700";

	const handleSearch = () => {
		onSearch({
			title: searchTerm.trim() || undefined,
			location: location.trim() || undefined,
		});
	};

	const handleKeyPress = (e) => {
		if (e.key === "Enter") {
			handleSearch();
		}
	};

	return (
		<div className="bg-[var(--background-primary)] border border-white/20 backdrop-blur-sm rounded-lg">
			<div className=" p-6">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h1 className="text-3xl font-bold">Job Portal</h1>
						<p className="mt-1">Find your dream job with top companies</p>
					</div>
					<Button
						onClick={onToggleSidebar}
						variant="outline"
						className="bg-[var(--background-secondary)] border-white/20 text-white hover:bg-[var(--background-tertiary)] cursor-pointer"
					>
						<Filter className="w-4 h-4 mr-2" />
						Filters
					</Button>
				</div>

				<div className="flex flex-col md:flex-row gap-4">
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" />
						<Input
							placeholder="Enter skills / designations / companies"
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							onKeyPress={handleKeyPress}
							className="pl-10 bg-[var(--background-secondary)] border-white/20"
						/>
					</div>

					<div className="md:w-64 relative">
						<MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" />
						<Input
							placeholder="Enter location"
							value={location}
							onChange={(e) => setLocation(e.target.value)}
							onKeyPress={handleKeyPress}
							className="pl-10 bg-[var(--background-secondary)] border-white/20"
						/>
					</div>

					<Button
						onClick={handleSearch}
						className={`${highlightBgClass} ${highlightHoverClass} px-8`}
					>
						Search
					</Button>
				</div>
			</div>
		</div>
	);
}
