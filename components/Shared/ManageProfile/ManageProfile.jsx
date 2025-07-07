"use client";

import { motion } from "framer-motion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, AlertCircle } from "lucide-react";
import BasicDetailsCard from "@/components/Shared/Profile/BasicDetailsCard.jsx";
import BioCard from "@/components/Shared/Profile/BioCard.jsx";
import EducationExperienceCard from "@/components/Shared/Profile/EducationExperienceCard.jsx";
import CompanyDetailsCard from "@/components/Shared/Profile/CompanyDetailsCard.jsx";
import ConnectionsCard from "@/components/Shared/Profile/ConnectionsCard.jsx";
import PostsCard from "@/components/Shared/Profile/PostsCard.jsx";
import MilestonesCard from "@/components/Shared/Profile/MilestonesCard.jsx";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import { useGetUserByIdQuery } from "@/redux/api/userApi.js";

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
		},
	},
};

const cardVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 },
};

export default function ManageProfile() {
	const { userId, isAdmin } = useCurrentUserData();
	const { highlightColor } = useCurrentSection();

	// Fetch user data using RTK Query
	const {
		data: userData,
		isLoading,
		error,
		refetch,
	} = useGetUserByIdQuery(userId, {
		skip: !userId,
		refetchOnMountOrArgChange: true,
	});

	// Loading state
	if (isLoading) {
		return (
			<div className="min-h-screen p-8">
				<div className="flex items-center justify-center py-20">
					<div className="text-center">
						<Loader2
							className={`h-12 w-12 animate-spin text-${highlightColor}-500 mx-auto mb-4`}
						/>
						<h2 className="text-xl font-semibold text-white mb-2">
							Loading Profile
						</h2>
						<p className="text-muted-foreground">
							Please wait while we fetch your profile data...
						</p>
					</div>
				</div>
			</div>
		);
	}

	// Error state
	if (error) {
		return (
			<div className="min-h-screen p-8">
				<div className="max-w-2xl mx-auto py-20">
					<Alert variant="destructive">
						<AlertCircle className="h-4 w-4" />
						<AlertDescription className="ml-2">
							<div>
								<p className="font-semibold mb-2">
									Failed to load profile data
								</p>
								<p className="text-sm mb-4">
									{error?.data?.message ||
										"An unexpected error occurred while loading your profile."}
								</p>
								<button
									onClick={() => refetch()}
									className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
								>
									Try Again
								</button>
							</div>
						</AlertDescription>
					</Alert>
				</div>
			</div>
		);
	}

	// No data state
	if (!userData?.data?.user) {
		return (
			<div className="min-h-screen p-8">
				<div className="max-w-2xl mx-auto py-20 text-center">
					<h2 className="text-xl font-semibold text-white mb-2">
						No Profile Data Found
					</h2>
					<p className="text-muted-foreground mb-4">
						We couldn't find your profile data. Please try refreshing the page
						or contact support if the issue persists.
					</p>
					<button
						onClick={() => refetch()}
						className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-md transition-colors"
					>
						Refresh Profile
					</button>
				</div>
			</div>
		);
	}

	const milestones = [
		userData?.data?.user.milestone_company,
		userData?.data?.user.milestone_profile,
		userData?.data?.user.milestone_onelink,
		userData?.data?.user.milestone_posts,
		userData?.data?.user.milestone_documents,
	];

	return (
		<div className="min-h-screen p-8">
			<motion.div
				variants={containerVariants}
				initial="hidden"
				animate="visible"
				className="grid grid-cols-1 lg:grid-cols-3 gap-6"
			>
				{/* Left Column */}
				<div className="lg:col-span-2 space-y-6">
					<motion.div variants={cardVariants}>
						<BasicDetailsCard userData={userData?.data?.user} />
					</motion.div>

					<motion.div variants={cardVariants}>
						<BioCard userData={userData?.data?.user} />
					</motion.div>

					<motion.div variants={cardVariants}>
						<EducationExperienceCard />
					</motion.div>

					<motion.div variants={cardVariants}>
						<CompanyDetailsCard
							companyData={userData?.data?.user?.companyData}
							canEdit={isAdmin}
						/>
					</motion.div>

					<motion.div variants={cardVariants}>
						<PostsCard userId={userId} />
					</motion.div>
				</div>

				{/* Right Column */}
				<div className="space-y-6">
					<motion.div variants={cardVariants}>
						<ConnectionsCard
							connections={userData?.data?.user?.recentConnections}
						/>
					</motion.div>

					<motion.div variants={cardVariants}>
						<MilestonesCard milestones={milestones} />
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
}
