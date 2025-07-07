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
import { setUser } from "@/redux/slices/authSlice";

export const useLogin = () => {
	const dispatch = useDispatch();
	const router = useRouter();

	// RTK Query mutations
	const [sendOtp, { isLoading: isOtpSending }] = useSendOtpMutation();
	const [verifyOtp, { isLoading: isOtpVerifying }] = useVerifyOtpMutation();
	const [login, { isLoading: isLoggingIn }] = useLoginMutation();

	// Process successful login response
	const processLoginSuccess = (response, userType) => {
		if (response?.token && response?.user) {
			// Store token and login status in localStorage
			localStorage.setItem("accessToken", response.token);
			localStorage.setItem("isLoggedIn", "true");
			localStorage.setItem("userType", userType);

			// Handle visit count for onboarding/tutorial flows
			const userVisitCount = localStorage.getItem("userVisit");
			localStorage.setItem("userVisit", userVisitCount ? "2" : "1");

			// Update Redux state with user profile and token
			dispatch(setUser({ ...response.user, token: response.token }));

			toast.success("Login successful!");

			// Redirect based on user type
			router.push(
				response.user.isInvestor === "true" ? "/investor/home" : "/startup/home"
			);
		} else {
			toast.error("Login failed. Please try again.");
		}
	};

	const loading = isOtpSending || isOtpVerifying || isLoggingIn;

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
