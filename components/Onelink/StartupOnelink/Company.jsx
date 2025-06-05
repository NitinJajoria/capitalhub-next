"use client";

import { useState, useEffect } from "react";
import CompanyProfileView from "@/components/StartupSection/Company/views/CompanyProfileView.jsx";

// Mock data - in a real app, this would come from an API
const mockCompanyData = {
	_id: "company123",
	company: "Capital Hub",
	tagline: "Let's build a valuable venture together",
	logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
	location: "Bengaluru",
	startedAtDate: "2022-01-01",
	lastFunding: "Jan 2023",
	stage: "Minimum Viable Product(MVP)",
	sector: "B2B",
	industryType: "Fintech",
	description:
		"Welcome to Capital HUB, where our mission is to empower millions of aspiring Indian entrepreneurs in building successful startups. Our platform provides a dynamic ecosystem, connecting startups with investors and fostering growth and innovation. With a relentless commitment to supporting the startup community, we strive to be the driving force behind India's entrepreneurial revolution. Join us on this exciting journey as we collectively shape a thriving future for the Indian startup landscape.",
	vision:
		"To build an elegant ecosystem for startups and investors with the power of networking.",
	mission:
		"To support entrepreneurs and investors with fundraising, Growth partnership and power collaboration across incubators across India.",
	noOfEmployees: "14",
	team: [
		{
			name: "Pramod Badiger",
			role: "Founder & CEO",
			image:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1720428026/TheCapitalHub/startUps/logos/siorj2zc1q2ayvuwz7zw.webp",
		},
		{
			name: "Aman Dwivedi",
			role: "Technical Head",
			image:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
		},
		{
			name: "Dhairya Jain",
			role: "FullStack Developer",
			image:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
		},
	],
	keyFocus: "Finance, Artificial Intelligence AI, Virtual Reality VR, Fintech",
	socialLinks: {
		website: "https://example.com",
		linkedin: "https://linkedin.com/company/example",
		twitter: "",
		facebook: "",
	},
	colorCard: {
		total_investment: "5000000",
		no_of_investers: "12",
		last_round_investment: "2000000",
		fund_ask: "10000000",
		valuation: "50000000",
		raised_funds: "7000000",
		last_year_revenue: "3000000",
		target: "6000000",
	},
	TAM: "$10 Billion",
	SAM: "$5 Billion",
	SOM: "$100 Million",
	founderId: "user123",
};
export default function Company() {
	const [companyData, setCompanyData] = useState({});
	useEffect(() => {
		setCompanyData(mockCompanyData);
	}, []);

	return (
		<div className="p-8">
			<CompanyProfileView companyData={companyData} />
		</div>
	);
}
