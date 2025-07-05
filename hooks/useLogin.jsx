"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import {
	useSendOtpMutation,
	useVerifyOtpMutation,
	useLoginMutation,
} from "@/redux/api/authApi";
import { useGetUserByIdQuery } from "@/redux/api/userApi";
import { setUser } from "@/redux/slices/authSlice";

export const useLogin = () => {
	const dispatch = useDispatch();
	const router = useRouter();

	// RTK Query mutations
	const [sendOtp, { isLoading: isOtpSending }] = useSendOtpMutation();
	const [verifyOtp, { isLoading: isOtpVerifying }] = useVerifyOtpMutation();
	const [login, { isLoading: isLoggingIn }] = useLoginMutation();

	// State for user data fetching
	const [userId, setUserId] = useState(null);
	const [authToken, setAuthToken] = useState(null);

	// Fetch user data after successful login
	const {
		data: userData,
		isLoading: isUserDataLoading,
		isSuccess: isUserDataSuccess,
		isError: isUserDataError,
	} = useGetUserByIdQuery(userId, {
		skip: !userId || !authToken,
	});

	// Handle successful user data fetch
	useEffect(() => {
		if (isUserDataSuccess && userData && authToken) {
			const { user } = userData.data;

			// Update Redux state with user profile and token
			dispatch(setUser({ ...user, token: authToken }));

			toast.success("Login successful!");

			// Redirect based on user type
			router.push(
				user.isInvestor === "true" ? "/investor/home" : "/startup/home"
			);

			// Reset state
			setUserId(null);
			setAuthToken(null);
		}
	}, [isUserDataSuccess, userData, authToken, dispatch, router]);

	// Handle user data fetch error
	useEffect(() => {
		if (isUserDataError) {
			toast.error("Failed to fetch user data. Please try again.");
			setUserId(null);
			setAuthToken(null);
		}
	}, [isUserDataError]);

	// Process successful login response
	const processLoginSuccess = (response, userType) => {
		if (response?.token && response?.user?._id) {
			// Store token and login status in localStorage
			localStorage.setItem("accessToken", response.token);
			localStorage.setItem("isLoggedIn", "true");
			localStorage.setItem("userType", userType);

			// Handle visit count for onboarding/tutorial flows
			const userVisitCount = localStorage.getItem("userVisit");
			localStorage.setItem("userVisit", userVisitCount ? "2" : "1");

			// Set state to trigger user data fetch
			setUserId(response.user._id);
			setAuthToken(response.token);
		} else {
			toast.error("Login failed. Please try again.");
		}
	};

	const loading =
		isOtpSending || isOtpVerifying || isLoggingIn || isUserDataLoading;

	return {
		sendOtp,
		verifyOtp,
		login,
		processLoginSuccess,
		loading,
		isOtpSending,
		isOtpVerifying,
		isLoggingIn,
	};
};
