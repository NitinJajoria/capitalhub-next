"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchUserProfile } from "@/lib/Services/profileApi.js";
import ProfileLayout from "@/components/StartupSection/Profile/ProfileLayout.jsx";
import LoadingProfile from "@/components/StartupSection/Profile/LoadingProfile.jsx";

export default function ProfilePage() {
	const { type, username } = useParams();
	const [userData, setUserData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const loadProfile = async () => {
			try {
				setLoading(true);
				const data = await fetchUserProfile(username, type);
				setUserData(data);
			} catch (err) {
				console.error("Error loading profile:", err);
				setError("Failed to load profile data");
			} finally {
				setLoading(false);
			}
		};

		loadProfile();
	}, [username, type]);

	if (loading) {
		return <LoadingProfile />;
	}

	if (error) {
		return <div className="text-center py-20 text-red-500">{error}</div>;
	}

	return <ProfileLayout userData={userData} profileType={type} />;
}
