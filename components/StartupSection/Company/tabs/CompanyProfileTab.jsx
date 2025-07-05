// "use client";

// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { Card } from "@/components/ui/card";
// import CompanyProfileForm from "@/components/StartupSection/Company/forms/CompanyProfileForm.jsx";
// import CompanyProfileView from "@/components/StartupSection/Company/views/CompanyProfileView.jsx";
// import AffiliationRequests from "@/components/StartupSection/Company/affiliation/AffiliationRequests.jsx";
// import AffiliatedUsers from "@/components/StartupSection/Company/affiliation/AffiliatedUsers.jsx";
// import CompanySelector from "@/components/StartupSection/Company/CompanySelector.jsx";
// import { Button } from "@/components/ui/button";
// import { PlusCircle, Edit } from "lucide-react";
// import { MdOutlineExpandLess, MdOutlineExpandMore } from "react-icons/md";
// import { useCurrentSection } from "@/hooks/useCurrentSection";
// import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";

// // Mock data - in a real app, this would come from an API
// const mockCompanyData = {
// 	_id: "company123",
// 	company: "Capital Hub",
// 	tagline: "Let's build a valuable venture together",
// 	logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
// 	location: "Bengaluru",
// 	startedAtDate: "2022-01-01",
// 	lastFunding: "Jan 2023",
// 	stage: "Minimum Viable Product(MVP)",
// 	sector: "B2B",
// 	industryType: "Fintech",
// 	description:
// 		"Welcome to Capital HUB, where our mission is to empower millions of aspiring Indian entrepreneurs in building successful startups. Our platform provides a dynamic ecosystem, connecting startups with investors and fostering growth and innovation. With a relentless commitment to supporting the startup community, we strive to be the driving force behind India's entrepreneurial revolution. Join us on this exciting journey as we collectively shape a thriving future for the Indian startup landscape.",
// 	vision:
// 		"To build an elegant ecosystem for startups and investors with the power of networking.",
// 	mission:
// 		"To support entrepreneurs and investors with fundraising, Growth partnership and power collaboration across incubators across India.",
// 	noOfEmployees: "14",
// 	team: [
// 		{
// 			name: "Pramod Badiger",
// 			role: "Founder & CEO",
// 			image:
// 				"https://res.cloudinary.com/drjt9guif/image/upload/v1720428026/TheCapitalHub/startUps/logos/siorj2zc1q2ayvuwz7zw.webp",
// 		},
// 		{
// 			name: "Aman Dwivedi",
// 			role: "Technical Head",
// 			image:
// 				"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
// 		},
// 		{
// 			name: "Dhairya Jain",
// 			role: "FullStack Developer",
// 			image:
// 				"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
// 		},
// 	],
// 	keyFocus: "Finance, Artificial Intelligence AI, Virtual Reality VR, Fintech",
// 	socialLinks: {
// 		website: "https://example.com",
// 		linkedin: "https://linkedin.com/company/example",
// 		twitter: "",
// 		facebook: "",
// 	},
// 	colorCard: {
// 		total_investment: "5000000",
// 		no_of_investers: "12",
// 		last_round_investment: "2000000",
// 		fund_ask: "10000000",
// 		valuation: "50000000",
// 		raised_funds: "7000000",
// 		last_year_revenue: "3000000",
// 		target: "6000000",
// 	},
// 	TAM: "$10 Billion",
// 	SAM: "$5 Billion",
// 	SOM: "$100 Million",
// 	founderId: "user123",
// };

// // Mock affiliated users data - in a real app, this would come from an API
// const mockAffiliatedUsers = [
// 	{
// 		_id: "user1",
// 		firstName: "Muttana",
// 		lastName: "Harideep",
// 		userName: "muttana.harideep",
// 		profilePicture: "",
// 	},
// 	{
// 		_id: "user2",
// 		firstName: "Dhairya",
// 		lastName: "Jain",
// 		userName: "dhairya.jain",
// 		profilePicture:
// 			"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
// 	},
// 	{
// 		_id: "user3",
// 		firstName: "Aman",
// 		lastName: "Dwivedi",
// 		userName: "amandwdi",
// 		profilePicture:
// 			"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
// 	},
// 	{
// 		_id: "user4",
// 		firstName: "Nitin",
// 		lastName: "Kumar",
// 		userName: "nitin.kumar",
// 		profilePicture:
// 			"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
// 	},
// 	{
// 		_id: "user5",
// 		firstName: "Megha",
// 		lastName: "Rustagi",
// 		userName: "megha.rustagi",
// 		profilePicture: "",
// 	},
// 	{
// 		_id: "user6",
// 		firstName: "Kaveri",
// 		lastName: "Badiger",
// 		userName: "kaveri.badiger",
// 		profilePicture: "",
// 	},
// 	{
// 		_id: "user7",
// 		firstName: "Upma",
// 		lastName: "Singh",
// 		userName: "Upmasingh",
// 		profilePicture: "",
// 	},
// 	{
// 		_id: "user8",
// 		firstName: "Rohit",
// 		lastName: "Sharma",
// 		userName: "Rohit.Sharma",
// 		profilePicture: "",
// 	},
// ];

// export default function CompanyProfileTab() {
// 	const { highlightColor } = useCurrentSection();
// 	const { isAdmin } = useCurrentUserData();
// 	const [companyData, setCompanyData] = useState(null);
// 	const [isEditing, setIsEditing] = useState(false);
// 	const [isAdding, setIsAdding] = useState(false);
// 	const [pendingRequests, setPendingRequests] = useState(0);
// 	const [showRequests, setShowRequests] = useState(false);
// 	const [loggedInUserId, setLoggedInUserId] = useState("user123");
// 	const [affiliatedUsers, setAffiliatedUsers] = useState([]);

// 	// Simulate fetching data
// 	useEffect(() => {
// 		// In a real app, fetch from API
// 		setTimeout(() => {
// 			setCompanyData(mockCompanyData);
// 			setPendingRequests(2);
// 			setAffiliatedUsers(mockAffiliatedUsers);
// 		}, 500);
// 	}, []);

// 	const handleAddNew = () => {
// 		setIsAdding(true);
// 		setCompanyData(null);
// 	};

// 	const handleEdit = () => {
// 		setIsEditing(true);
// 	};

// 	const handleSave = (updatedData) => {
// 		// In a real app, save to API
// 		setCompanyData(updatedData);
// 		setIsEditing(false);
// 		setIsAdding(false);
// 	};

// 	const handleCancel = () => {
// 		setIsEditing(false);
// 		setIsAdding(false);
// 	};

// 	const handleSelectCompany = (company) => {
// 		// In a real app, fetch company data from API
// 		setCompanyData(mockCompanyData);
// 		setIsAdding(false);
// 	};

// 	const handleUserClick = (username) => {
// 		// Navigate to user profile - in a real app, this would likely use router.push
// 		console.log(`Navigating to user profile: ${username}`);
// 	};

// 	return (
// 		<div className="space-y-6">
// 			{/* Affiliation Requests */}
// 			{pendingRequests > 0 && isAdmin && (
// 				<motion.div
// 					initial={{ opacity: 0, y: -20 }}
// 					animate={{ opacity: 1, y: 0 }}
// 					className=" text-white rounded-lg cursor-pointer"
// 					onClick={() => setShowRequests(!showRequests)}
// 				>
// 					<div
// 						className={`flex justify-between items-center bg-${highlightColor}-500 p-4 rounded-lg`}
// 					>
// 						<p className="font-medium">
// 							You have {pendingRequests} pending affiliation requests
// 						</p>

// 						<span>
// 							{showRequests ? (
// 								<MdOutlineExpandLess size={24} />
// 							) : (
// 								<MdOutlineExpandMore size={24} />
// 							)}
// 						</span>
// 					</div>

// 					{showRequests && (
// 						<motion.div
// 							initial={{ opacity: 0, height: 0 }}
// 							animate={{ opacity: 1, height: "auto" }}
// 							className="mt-4 p-4 bg-[var(--background-primary)] rounded-lg"
// 						>
// 							<AffiliationRequests />
// 						</motion.div>
// 					)}
// 				</motion.div>
// 			)}

// 			{/* AffiliatedUsers */}
// 			{isAdmin && companyData && (
// 				<AffiliatedUsers
// 					affiliatedUsers={affiliatedUsers}
// 					isOwner={isAdmin}
// 					onUserClick={handleUserClick}
// 				/>
// 			)}

// 			{!isAdding && !isEditing && companyData ? (
// 				<>
// 					{/* Add new company details or select an existing company */}
// 					<Card className="p-6 space-y-6 bg-[var(--background-primary)] border-none">
// 						<div className="text-center">
// 							<Button
// 								onClick={handleAddNew}
// 								className="bg-orange-500 hover:bg-orange-600 text-white"
// 							>
// 								<PlusCircle className="mr-2 h-4 w-4" />
// 								Add new company details
// 							</Button>
// 						</div>

// 						<div className="text-center">
// 							<p className="text-lg">Or</p>
// 						</div>

// 						<div className="space-y-4">
// 							<p className="text-lg">Choose from an existing Company</p>
// 							<CompanySelector onSelectCompany={handleSelectCompany} />
// 						</div>
// 					</Card>

// 					{/* View company details and edit button */}
// 					<div className="space-y-6">
// 						{isAdmin && (
// 							<Card className="p-4 bg-[var(--background-primary)] border-none">
// 								<Button
// 									onClick={handleEdit}
// 									className="bg-orange-500 hover:bg-orange-600 text-white"
// 								>
// 									<Edit className="mr-2 h-4 w-4" />
// 									Edit company details
// 								</Button>
// 							</Card>
// 						)}

// 						<CompanyProfileView companyData={companyData} />
// 					</div>
// 				</>
// 			) : (
// 				isAdding ||
// 				isEditing || (
// 					<CompanyProfileForm
// 						initialData={isEditing ? companyData : null}
// 						onSave={handleSave}
// 						onCancel={handleCancel}
// 					/>
// 				)
// 			)}
// 		</div>
// 	);
// }

"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "react-hot-toast";
import { PlusCircle, Edit, AlertCircle, Loader2 } from "lucide-react";
import { MdOutlineExpandLess, MdOutlineExpandMore } from "react-icons/md";

import CompanyProfileForm from "@/components/StartupSection/Company/forms/CompanyProfileForm.jsx";
import CompanyProfileView from "@/components/StartupSection/Company/views/CompanyProfileView.jsx";
import AffiliationRequests from "@/components/StartupSection/Company/affiliation/AffiliationRequests.jsx";
import AffiliatedUsers from "@/components/StartupSection/Company/affiliation/AffiliatedUsers.jsx";
import CompanySelector from "@/components/StartupSection/Company/CompanySelector.jsx";

import { useCurrentSection } from "@/hooks/useCurrentSection";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";

// RTK Query hooks
import {
	useGetStartupByFounderIdQuery,
	useGetMemberAffiliationRequestsQuery,
	useCreateStartupMutation,
	useUpdateStartupMutation,
} from "@/redux/api/startupApi.js";

export default function CompanyProfileTab() {
	const { currentSection, highlightColor } = useCurrentSection();
	const { isAdmin } = useCurrentUserData();

	const [isEditing, setIsEditing] = useState(false);
	const [isAdding, setIsAdding] = useState(false);
	const [showRequests, setShowRequests] = useState(false);
	const [selectedCompanyId, setSelectedCompanyId] = useState(null);

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);
	const userId = currentUser?._id;

	// RTK Query hooks
	const {
		data: startupData,
		isLoading: isLoadingStartup,
		isError: isStartupError,
		error: startupError,
		refetch: refetchStartup,
	} = useGetStartupByFounderIdQuery(userId, {
		skip: !userId,
	});

	const {
		data: affiliationRequestsData,
		isLoading: isLoadingRequests,
		isError: isRequestsError,
		refetch: refetchRequests,
	} = useGetMemberAffiliationRequestsQuery(undefined, {
		skip: !userId || !isAdmin,
	});

	const [createStartup, { isLoading: isCreating }] = useCreateStartupMutation();
	const [updateStartup, { isLoading: isUpdating }] = useUpdateStartupMutation();

	const companyData = startupData?.data;
	const pendingRequests =
		affiliationRequestsData?.data?.filter((req) => req.status === "pending") ||
		[];
	const affiliatedUsers = startupData?.data?.team || [];

	const handleAddNew = () => {
		setIsAdding(true);
		setSelectedCompanyId(null);
	};

	const handleEdit = () => {
		setIsEditing(true);
	};

	const handleSave = async (formData) => {
		try {
			let result;

			if (isEditing && companyData) {
				// Update existing startup
				result = await updateStartup({
					startupId: companyData._id,
					...formData,
				}).unwrap();

				toast.success("Your company profile has been updated successfully.");
			} else {
				// Create new startup
				result = await createStartup(formData).unwrap();

				toast.success("Your company profile has been created successfully.");
			}

			// Refresh startup data
			refetchStartup();

			setIsEditing(false);
			setIsAdding(false);
		} catch (error) {
			console.error("Failed to save company:", error);

			toast.error("Something went wrong while saving your company profile.");
		}
	};

	const handleCancel = () => {
		setIsEditing(false);
		setIsAdding(false);
		setSelectedCompanyId(null);
	};

	const handleSelectCompany = (company) => {
		setSelectedCompanyId(company._id);
		setIsAdding(false);
		// In a real implementation, you might want to fetch the selected company's data
		// or handle company switching logic here
	};

	const handleUserClick = (user) => {
		// Navigate to user profile - in a real app, this would likely use router.push
		console.log(`Navigating to user profile: ${user.username}`);
		router.push(`${currentSection}/profile/private/${user.userId}`);
	};

	// Loading skeleton
	const LoadingSkeleton = () => (
		<div className="space-y-6">
			<Card className="p-6 bg-[var(--background-primary)] border-none">
				<div className="space-y-4">
					<div className="flex items-center space-x-4">
						<Skeleton className="h-20 w-20 rounded-full bg-gray-800" />
						<div className="space-y-2">
							<Skeleton className="h-6 w-48 bg-gray-800" />
							<Skeleton className="h-4 w-32 bg-gray-800" />
						</div>
					</div>
					<Skeleton className="h-24 w-full bg-gray-800" />
				</div>
			</Card>
		</div>
	);

	// Error component
	const ErrorComponent = ({ error, onRetry }) => (
		<Card className="p-6 bg-[var(--background-primary)] border-none">
			<div className="flex flex-col items-center justify-center py-8">
				<AlertCircle className="h-12 w-12 text-red-500 mb-4" />
				<h3 className="text-lg font-semibold mb-2">
					Failed to Load Company Data
				</h3>
				<p className="text-sm text-muted-foreground mb-4 text-center">
					{error?.data?.message ||
						"Something went wrong while loading your company profile."}
				</p>
				<Button
					variant="outline"
					onClick={onRetry}
					className="cursor-pointer bg-transparent"
				>
					Try Again
				</Button>
			</div>
		</Card>
	);

	// Show loading state
	if (isLoadingStartup) {
		return <LoadingSkeleton />;
	}

	// Show error state
	if (isStartupError) {
		return <ErrorComponent error={startupError} onRetry={refetchStartup} />;
	}

	return (
		<div className="space-y-6">
			{/* Affiliation Requests */}
			{pendingRequests.length > 0 && isAdmin && (
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className="text-white rounded-lg cursor-pointer"
					onClick={() => setShowRequests(!showRequests)}
				>
					<div
						className={`flex justify-between items-center bg-${highlightColor}-500 p-4 rounded-lg`}
					>
						<p className="font-medium">
							You have {pendingRequests.length} pending affiliation requests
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

			{/* Affiliated Users */}
			{isAdmin && companyData && (
				<AffiliatedUsers
					affiliatedUsers={affiliatedUsers}
					isOwner={isAdmin}
					onUserClick={handleUserClick}
				/>
			)}

			{/* Main Content */}
			{!isAdding && !isEditing && companyData ? (
				<>
					{/* Company Actions */}
					<Card className="p-6 space-y-6 bg-[var(--background-primary)] border-none">
						<div className="flex flex-col items-center gap-4 justify-center">
							<Button
								onClick={handleAddNew}
								className="w-1/3 bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
							>
								<PlusCircle className="mr-2 h-4 w-4" />
								Add new company details
							</Button>

							<div className="text-center">
								<p className="text-lg">Or</p>
							</div>

							<div className="w-full space-y-4">
								<p className="text-lg text-center">
									Choose from an existing Company
								</p>
								<CompanySelector onSelectCompany={handleSelectCompany} />
							</div>
						</div>
					</Card>

					{/* Edit Button */}
					{isAdmin && (
						<Card className="p-4 bg-[var(--background-primary)] border-none">
							<Button
								onClick={handleEdit}
								className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
								disabled={isUpdating}
							>
								{isUpdating ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										Updating...
									</>
								) : (
									<>
										<Edit className="mr-2 h-4 w-4" />
										Edit company details
									</>
								)}
							</Button>
						</Card>
					)}

					{/* Company Profile View */}
					<CompanyProfileView companyData={companyData} />
				</>
			) : !companyData && !isAdding && !isEditing ? (
				// No company data - show create options
				<Card className="p-6 space-y-6 bg-[var(--background-primary)] border-none">
					<div className="text-center py-8">
						<h3 className="text-xl font-semibold mb-4">
							No Company Profile Found
						</h3>
						<p className="text-muted-foreground mb-6">
							Create a new company profile or select an existing one.
						</p>

						<div className="space-y-4">
							<Button
								onClick={handleAddNew}
								className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
							>
								<PlusCircle className="mr-2 h-4 w-4" />
								Create Company Profile
							</Button>

							<div className="text-center">
								<p className="text-lg">Or</p>
							</div>

							<div className="space-y-4">
								<p className="text-lg">Choose from an existing Company</p>
								<CompanySelector onSelectCompany={handleSelectCompany} />
							</div>
						</div>
					</div>
				</Card>
			) : (
				// Show form for adding/editing
				<CompanyProfileForm
					initialData={isEditing ? companyData : null}
					onSave={handleSave}
					onCancel={handleCancel}
					isLoading={isCreating || isUpdating}
				/>
			)}
		</div>
	);
}
