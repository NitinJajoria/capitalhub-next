"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import CompanyProfileForm from "@/components/StartupSection/Company/forms/CompanyProfileForm.jsx";
import CompanyProfileView from "@/components/StartupSection/Company/views/CompanyProfileView.jsx";
import AffiliationRequests from "@/components/StartupSection/Company/affiliation/AffiliationRequests.jsx";
import AffiliatedUsers from "@/components/StartupSection/Company/affiliation/AffiliatedUsers.jsx";
import CompanySelector from "@/components/StartupSection/Company/CompanySelector.jsx";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit } from "lucide-react";
import { MdOutlineExpandLess, MdOutlineExpandMore } from "react-icons/md";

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

// Mock affiliated users data - in a real app, this would come from an API
const mockAffiliatedUsers = [
	{
		_id: "user1",
		firstName: "Muttana",
		lastName: "Harideep",
		userName: "muttana.harideep",
		profilePicture: "",
	},
	{
		_id: "user2",
		firstName: "Dhairya",
		lastName: "Jain",
		userName: "dhairya.jain",
		profilePicture:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
	},
	{
		_id: "user3",
		firstName: "Aman",
		lastName: "Dwivedi",
		userName: "amandwdi",
		profilePicture:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
	},
	{
		_id: "user4",
		firstName: "Nitin",
		lastName: "Kumar",
		userName: "nitin.kumar",
		profilePicture:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
	},
	{
		_id: "user5",
		firstName: "Megha",
		lastName: "Rustagi",
		userName: "megha.rustagi",
		profilePicture: "",
	},
	{
		_id: "user6",
		firstName: "Kaveri",
		lastName: "Badiger",
		userName: "kaveri.badiger",
		profilePicture: "",
	},
	{
		_id: "user7",
		firstName: "Upma",
		lastName: "Singh",
		userName: "Upmasingh",
		profilePicture: "",
	},
	{
		_id: "user8",
		firstName: "Rohit",
		lastName: "Sharma",
		userName: "Rohit.Sharma",
		profilePicture: "",
	},
];

export default function CompanyProfileTab() {
	const [companyData, setCompanyData] = useState(null);
	const [isEditing, setIsEditing] = useState(false);
	const [isAdding, setIsAdding] = useState(false);
	const [pendingRequests, setPendingRequests] = useState(0);
	const [showRequests, setShowRequests] = useState(false);
	const [loggedInUserId, setLoggedInUserId] = useState("user123");
	const [affiliatedUsers, setAffiliatedUsers] = useState([]);

	// Simulate fetching data
	useEffect(() => {
		// In a real app, fetch from API
		setTimeout(() => {
			setCompanyData(mockCompanyData);
			setPendingRequests(2);
			setAffiliatedUsers(mockAffiliatedUsers);
		}, 500);
	}, []);

	const handleAddNew = () => {
		setIsAdding(true);
		setCompanyData(null);
	};

	const handleEdit = () => {
		setIsEditing(true);
	};

	const handleSave = (updatedData) => {
		// In a real app, save to API
		setCompanyData(updatedData);
		setIsEditing(false);
		setIsAdding(false);
	};

	const handleCancel = () => {
		setIsEditing(false);
		setIsAdding(false);
	};

	const handleSelectCompany = (company) => {
		// In a real app, fetch company data from API
		setCompanyData(mockCompanyData);
		setIsAdding(false);
	};

	const handleUserClick = (username) => {
		// Navigate to user profile - in a real app, this would likely use router.push
		console.log(`Navigating to user profile: ${username}`);
	};

	const isOwner = companyData && companyData.founderId === loggedInUserId;

	return (
		<div className="space-y-6">
			{pendingRequests > 0 && isOwner && (
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className=" text-white rounded-lg cursor-pointer"
					onClick={() => setShowRequests(!showRequests)}
				>
					<div className="flex justify-between items-center bg-orange-500 p-4 rounded-lg">
						<p className="font-medium">
							You have {pendingRequests} pending affiliation requests
						</p>

						<span>
							{showRequests ? (
								<MdOutlineExpandLess size={24} />
							) : (
								<MdOutlineExpandMore size={24} />
							)}
						</span>
					</div>

					{showRequests && (
						<motion.div
							initial={{ opacity: 0, height: 0 }}
							animate={{ opacity: 1, height: "auto" }}
							className="mt-4 p-4 bg-[var(--background-primary)] rounded-lg"
						>
							<AffiliationRequests />
						</motion.div>
					)}
				</motion.div>
			)}

			{/* AffiliatedUsers */}
			{isOwner && companyData && (
				<AffiliatedUsers
					affiliatedUsers={affiliatedUsers}
					isOwner={isOwner}
					onUserClick={handleUserClick}
				/>
			)}

			{!companyData && !isAdding ? (
				<Card className="p-6 space-y-6 bg-[var(--background-primary)] border-none">
					<div className="text-center">
						<Button
							onClick={handleAddNew}
							className="bg-orange-500 hover:bg-orange-600 text-white"
						>
							<PlusCircle className="mr-2 h-4 w-4" />
							Add new company details
						</Button>
					</div>

					<div className="text-center">
						<p className="text-lg">Or</p>
					</div>

					<div className="space-y-4">
						<p className="text-lg">Choose from an existing Company</p>
						<CompanySelector onSelectCompany={handleSelectCompany} />
					</div>
				</Card>
			) : isAdding || isEditing ? (
				<CompanyProfileForm
					initialData={isEditing ? companyData : null}
					onSave={handleSave}
					onCancel={handleCancel}
				/>
			) : (
				<div className="space-y-6">
					{isOwner && (
						<Card className="p-4 bg-[var(--background-primary)] border-none">
							<Button
								onClick={handleEdit}
								className="bg-orange-500 hover:bg-orange-600 text-white"
							>
								<Edit className="mr-2 h-4 w-4" />
								Edit company details
							</Button>
						</Card>
					)}

					<CompanyProfileView companyData={companyData} />
				</div>
			)}
		</div>
	);
}
