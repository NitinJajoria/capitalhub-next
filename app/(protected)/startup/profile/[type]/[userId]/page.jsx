"use client";

import { useParams } from "next/navigation";
import { useGetFounderProfilePageDataQuery } from "@/redux/api/userApi.js";
import ProfileLayout from "@/components/StartupSection/Profile/ProfileLayout.jsx";
import LoadingProfile from "@/components/StartupSection/Profile/LoadingProfile.jsx";

export default function ProfilePage() {
	const { type, userId } = useParams();

	// RTK Query hook to fetch profile data
	const {
		data: profileData,
		isLoading,
		isError,
		error,
		refetch,
	} = useGetFounderProfilePageDataQuery(userId, {
		skip: !userId, // Skip query if no userId
	});

	const userData = profileData?.data;

	if (isLoading) {
		return <LoadingProfile />;
	}

	if (isError) {
		return (
			<div className="text-center py-20">
				<div className="text-red-500 mb-4">
					{error?.data?.message || "Failed to load profile data"}
				</div>
				<button
					onClick={() => refetch()}
					className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
				>
					Try Again
				</button>
			</div>
		);
	}

	if (!userData) {
		return (
			<div className="text-center py-20 text-muted-foreground">
				Profile not found or data not available
			</div>
		);
	}

	return <ProfileLayout userData={userData} profileType={type} />;
}
