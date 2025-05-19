"use client";

import axios from "axios";
const baseUrl = process.env.NEXT_PUBLIC_API_URL;

// Helper function to get the token from localStorage
const getAuthToken = () => {
	return localStorage.getItem("accessToken");
};

// Create an instance of Axios with default headers
const axiosInstance = axios.create({
	baseURL: baseUrl,
	headers: {
		"Content-Type": "application/json",
	},
});

// Request interceptor to include the token in the 'Authorization' header
axiosInstance.interceptors.request.use(
	(config) => {
		const token = getAuthToken();
		if (token) {
			config.headers["Authorization"] = `Bearer ${token}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

export default axiosInstance;
