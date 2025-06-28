import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
	reducerPath: "authApi",
	baseQuery: fetchBaseQuery({
		baseUrl: `${process.env.NEXT_PUBLIC_API_URL}`,
		prepareHeaders: (headers, { getState }) => {
			// Get token from Redux state or localStorage
			const token =
				getState().auth?.token || localStorage.getItem("accessToken");
			if (token) {
				headers.set("authorization", `Bearer ${token}`);
			}
			return headers;
		},
	}),

	endpoints: (builder) => ({
		sendOtp: builder.mutation({
			query: (phoneNumber) => ({
				url: "/users/send_otp",
				method: "POST",
				body: { phoneNumber },
			}),
			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					orderId: response.data.orderId,
					message: response.message,
					status: response.status,
				};
			},
		}),

		resendOtp: builder.mutation({
			query: (phoneNumber) => ({
				url: "/users/resend_otp",
				method: "POST",
				body: { phoneNumber },
			}),
			transformResponse: (response) => {
				return {
					orderId: response.orderId,
					message: response.message,
					...response,
				};
			},
		}),

		verifyOtp: builder.mutation({
			query: (credentials) => ({
				url: "/users/verify_otp",
				method: "POST",
				body: credentials,
			}),
			transformResponse: (response) => {
				// Ensure the response has the expected structure
				console.log("Response from verifyOtp:", response);
				return {
					isOTPVerified: response.isOTPVerified,
					user: response.data.user,
					token: response.data.token,
					message: response.message,
					status: response.status,
				};
			},
		}),

		login: builder.mutation({
			query: (credentials) => ({
				url: "/users/login",
				method: "POST",
				body: credentials,
			}),
			transformResponse: (response) => {
				return {
					user: response.data.user,
					token: response.data.token,
					message: response.message,
					status: response.status,
				};
			},
		}),
	}),
});

export const {
	useSendOtpMutation,
	useResendOtpMutation,
	useVerifyOtpMutation,
	useLoginMutation,
} = authApi;
