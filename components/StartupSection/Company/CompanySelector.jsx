"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Mock data - in a real app, this would come from an API
const mockCompanies = [
	{
		_id: "company1",
		company: "Capital Hub",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
	},
	{
		_id: "company2",
		company: "Tech Innovators",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
	},
	{
		_id: "company3",
		company: "Future Finance",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
	},
];

export default function CompanySelector({ onSelectCompany }) {
	const [searchTerm, setSearchTerm] = useState("");
	const [companies, setCompanies] = useState([]);
	const [selectedCompany, setSelectedCompany] = useState(null);

	const handleSearch = (e) => {
		const term = e.target.value;
		setSearchTerm(term);

		if (term.length > 0) {
			// In a real app, this would be an API call
			const filteredCompanies = mockCompanies.filter((company) =>
				company.company.toLowerCase().includes(term.toLowerCase())
			);
			setCompanies(filteredCompanies);
		} else {
			setCompanies([]);
		}
	};

	const handleSelectCompany = (company) => {
		setSelectedCompany(company);
		setSearchTerm(company.company);
		setCompanies([]);
	};

	const handleSave = () => {
		if (selectedCompany) {
			onSelectCompany(selectedCompany);
		}
	};

	return (
		<div className="space-y-4">
			<div className="relative">
				<Input
					type="text"
					placeholder="Search company"
					value={searchTerm}
					onChange={handleSearch}
					className="w-full border-white/20 bg-[var(--background-secondary)] text-white"
				/>

				<AnimatePresence>
					{companies.length > 0 && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							className="absolute z-10 w-full mt-1 border-white/20 bg-[var(--background-secondary)] rounded-md shadow-lg"
						>
							{companies.map((company) => (
								<div
									key={company._id}
									className={`flex items-center p-2 hover:bg-muted cursor-pointer ${
										selectedCompany?._id === company._id ? "bg-muted" : ""
									}`}
									onClick={() => handleSelectCompany(company)}
								>
									<img
										src={company.logo || "/placeholder.svg"}
										alt={company.company}
										className="w-6 h-6 mr-2 rounded-full"
									/>
									<span>{company.company}</span>
								</div>
							))}
						</motion.div>
					)}
				</AnimatePresence>
			</div>

			<Button
				onClick={handleSave}
				disabled={!selectedCompany}
				className="w-full bg-orange-500 hover:bg-orange-600 text-white"
			>
				Save
			</Button>
		</div>
	);
}
