"use client";

import { useState, useEffect } from "react";
import { mockUserData } from "@/constants/MyStartups.js";

export function useUserData() {
	const [investments, setInvestments] = useState([]);
	const [interests, setInterests] = useState([]);
	const [pastInvestments, setPastInvestments] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const fetchUserData = async () => {
			setIsLoading(true);

			try {
				// Simulate API call with mock data
				await new Promise((resolve) => setTimeout(resolve, 1000));

				// Set data from API (using mock data for now)
				setInvestments(mockUserData.investments);
				setInterests(mockUserData.interests);
				setPastInvestments(mockUserData.pastInvestments);
			} catch (error) {
				console.error("Failed to fetch user data:", error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchUserData();
	}, []);

	return {
		investments,
		interests,
		pastInvestments,
		setInvestments,
		setInterests,
		setPastInvestments,
		isLoading,
	};
}
