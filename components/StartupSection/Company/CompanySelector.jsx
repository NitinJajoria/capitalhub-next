// "use client";

// import { useState } from "react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { motion, AnimatePresence } from "framer-motion";

// // Mock data - in a real app, this would come from an API
// const mockCompanies = [
// 	{
// 		_id: "company1",
// 		company: "Capital Hub",
// 		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
// 	},
// 	{
// 		_id: "company2",
// 		company: "Tech Innovators",
// 		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
// 	},
// 	{
// 		_id: "company3",
// 		company: "Future Finance",
// 		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
// 	},
// ];

// export default function CompanySelector({ onSelectCompany }) {
// 	const [searchTerm, setSearchTerm] = useState("");
// 	const [companies, setCompanies] = useState([]);
// 	const [selectedCompany, setSelectedCompany] = useState(null);

// 	const handleSearch = (e) => {
// 		const term = e.target.value;
// 		setSearchTerm(term);

// 		if (term.length > 0) {
// 			// In a real app, this would be an API call
// 			const filteredCompanies = mockCompanies.filter((company) =>
// 				company.company.toLowerCase().includes(term.toLowerCase())
// 			);
// 			setCompanies(filteredCompanies);
// 		} else {
// 			setCompanies([]);
// 		}
// 	};

// 	const handleSelectCompany = (company) => {
// 		setSelectedCompany(company);
// 		setSearchTerm(company.company);
// 		setCompanies([]);
// 	};

// 	const handleSave = () => {
// 		if (selectedCompany) {
// 			onSelectCompany(selectedCompany);
// 		}
// 	};

// 	return (
// 		<div className="space-y-4">
// 			<div className="relative">
// 				<Input
// 					type="text"
// 					placeholder="Search company"
// 					value={searchTerm}
// 					onChange={handleSearch}
// 					className="w-full border-white/20 bg-[var(--background-secondary)] text-white"
// 				/>

// 				<AnimatePresence>
// 					{companies.length > 0 && (
// 						<motion.div
// 							initial={{ opacity: 0, y: -10 }}
// 							animate={{ opacity: 1, y: 0 }}
// 							exit={{ opacity: 0, y: -10 }}
// 							className="absolute z-10 w-full mt-1 border-white/20 bg-[var(--background-secondary)] rounded-md shadow-lg"
// 						>
// 							{companies.map((company) => (
// 								<div
// 									key={company._id}
// 									className={`flex items-center p-2 hover:bg-muted cursor-pointer ${
// 										selectedCompany?._id === company._id ? "bg-muted" : ""
// 									}`}
// 									onClick={() => handleSelectCompany(company)}
// 								>
// 									<img
// 										src={company.logo || "/placeholder.svg"}
// 										alt={company.company}
// 										className="w-6 h-6 mr-2 rounded-full"
// 									/>
// 									<span>{company.company}</span>
// 								</div>
// 							))}
// 						</motion.div>
// 					)}
// 				</AnimatePresence>
// 			</div>

// 			<Button
// 				onClick={handleSave}
// 				disabled={!selectedCompany}
// 				className="w-full bg-orange-500 hover:bg-orange-600 text-white"
// 			>
// 				Save
// 			</Button>
// 		</div>
// 	);
// }

"use client";

import React from "react";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Building } from "lucide-react";
import { toast } from "react-hot-toast";

// RTK Query hooks
import { useSearchStartUpsQuery } from "@/redux/api/startupApi.js";

export default function CompanySelector({ onSelectCompany }) {
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCompany, setSelectedCompany] = useState(null);
	const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

	// Debounce search term
	React.useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearchTerm(searchTerm);
		}, 300);

		return () => clearTimeout(timer);
	}, [searchTerm]);

	// RTK Query hook for searching companies
	const {
		data: searchResults,
		isLoading,
		isError,
		error,
	} = useSearchStartUpsQuery(
		{
			searchQuery: debouncedSearchTerm,
		},
		{
			skip: !debouncedSearchTerm || debouncedSearchTerm.length < 2,
		}
	);

	const companies = searchResults?.data || [];

	const handleSearch = (e) => {
		const term = e.target.value;
		setSearchTerm(term);

		if (term.length === 0) {
			setSelectedCompany(null);
		}
	};

	const handleSelectCompany = (company) => {
		setSelectedCompany(company);
		setSearchTerm(company.company);
	};

	const handleSave = () => {
		if (selectedCompany) {
			onSelectCompany(selectedCompany);

			toast.success(`${selectedCompany.company} has been selected.`);
		}
	};

	return (
		<div className="w-full flex flex-col items-center space-y-4">
			<div className="relative w-full">
				<div className="w-full relative">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
					<Input
						type="text"
						placeholder="Search company..."
						value={searchTerm}
						onChange={handleSearch}
						className="w-full pl-10 border-white/20 bg-[var(--background-secondary)] text-white"
					/>
				</div>

				<AnimatePresence>
					{searchTerm.length >= 2 && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							className="absolute z-10 w-full mt-1 border border-white/20 bg-[var(--background-secondary)] rounded-md shadow-lg max-h-60 overflow-y-auto"
						>
							{isLoading ? (
								<div className="p-2 space-y-2">
									{[...Array(3)].map((_, index) => (
										<div key={index} className="flex items-center p-2">
											<Skeleton className="h-6 w-6 rounded-full bg-gray-700 mr-2" />
											<Skeleton className="h-4 w-32 bg-gray-700" />
										</div>
									))}
								</div>
							) : isError ? (
								<div className="p-4 text-center text-red-500">
									<p className="text-sm">
										{error?.data?.message || "Failed to search companies"}
									</p>
								</div>
							) : companies.length === 0 ? (
								<div className="p-4 text-center text-muted-foreground">
									<Building className="h-8 w-8 mx-auto mb-2" />
									<p className="text-sm">No companies found</p>
								</div>
							) : (
								companies.map((company) => (
									<div
										key={company._id}
										className={`flex items-center p-2 hover:bg-muted cursor-pointer transition-colors ${
											selectedCompany?._id === company._id ? "bg-muted" : ""
										}`}
										onClick={() => handleSelectCompany(company)}
									>
										<div className="w-6 h-6 mr-2 rounded-full overflow-hidden bg-muted flex items-center justify-center">
											{company.logo ? (
												<img
													src={company.logo || "/placeholder.svg"}
													alt={company.company}
													className="w-full h-full object-cover"
												/>
											) : (
												<Building className="h-4 w-4 text-muted-foreground" />
											)}
										</div>
										<div>
											<p className="font-medium">{company.company}</p>
											{company.location && (
												<p className="text-xs text-muted-foreground">
													{company.location}
												</p>
											)}
										</div>
									</div>
								))
							)}
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			<Button
				onClick={handleSave}
				disabled={!selectedCompany}
				className="w-1/3 bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
			>
				Select Company
			</Button>
		</div>
	);
}
