import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
	reducerPath: "userApi",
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
	tagTypes: [
		"User",
		"Profile",
		"Education",
		"Experience",
		"Analytics",
		"Subscription",
	],

	endpoints: (builder) => ({
		// ========================
		// USER PROFILE QUERIES
		// ========================

		// /getUserById/:id (get)
		getUserById: builder.query({
			query: (id) => ({
				url: `/users/getUserById/${id}`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
				};
			},
			providesTags: (result, error, id) => [{ type: "User", id }],
			keepUnusedDataFor: 300,
		}),

		// /getFounderProfilePageData/:founderId (get)
		getFounderProfilePageData: builder.query({
			query: (founderId) => ({
				url: `/users/getFounderProfilePageData/${founderId}`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
				};
			},
			providesTags: (result, error, founderId) => [
				{ type: "Profile", id: founderId },
			],
			keepUnusedDataFor: 300,
		}),

		// /search (get) -> { searchQuery } = req.query
		searchUsers: builder.query({
			query: ({ searchQuery, page = 1, limit = 10 }) => {
				const params = new URLSearchParams();

				if (searchQuery) {
					params.append("searchQuery", searchQuery);
				}
				if (page) {
					params.append("page", page);
				}
				if (limit) {
					params.append("limit", limit);
				}

				return {
					url: `/users/search?${params.toString()}`,
					method: "GET",
				};
			},
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
					totalPages: response.totalPages,
					currentPage: response.currentPage,
				};
			},
			keepUnusedDataFor: 120,
			serializeQueryArgs: ({ endpointName, queryArgs }) => {
				return `${endpointName}-${queryArgs.searchQuery || ""}-${
					queryArgs.page || 1
				}`;
			},
		}),

		// ========================
		// USER PROFILE MUTATIONS
		// ========================

		// /updateUserById/:userId (patch) body {data}
		updateUserById: builder.mutation({
			query: ({ userId, data }) => ({
				url: `/users/updateUserById/${userId}`,
				method: "PATCH",
				body: { data },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: (result, error, { userId }) => [
				{ type: "User", id: userId },
				{ type: "Profile", id: userId },
			],
		}),

		// /saveRequiredData (post) -> body { firstName, lastName, email, userName, investorData }
		saveRequiredData: builder.mutation({
			query: ({ firstName, lastName, email, userName, investorData }) => ({
				url: `/users/saveRequiredData`,
				method: "POST",
				body: { firstName, lastName, email, userName, investorData },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile"],
		}),

		// /updateFounder (patch) -> body { profilePicture, firstName, lastName, userName, experiences[], education[], companyName, designation, industry, experience, investmentPhilosophy }
		updateFounder: builder.mutation({
			query: ({
				profilePicture,
				firstName,
				lastName,
				userName,
				experiences,
				education,
				companyName,
				designation,
				industry,
				experience,
				investmentPhilosophy,
			}) => ({
				url: `/users/updateFounder`,
				method: "PATCH",
				body: {
					profilePicture,
					firstName,
					lastName,
					userName,
					experiences,
					education,
					companyName,
					designation,
					industry,
					experience,
					investmentPhilosophy,
				},
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile", "Education", "Experience"],
		}),

		// /deleteAccount (patch)
		deleteAccount: builder.mutation({
			query: () => ({
				url: `/users/deleteAccount`,
				method: "PATCH",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile"],
		}),

		// ========================
		// PASSWORD MANAGEMENT
		// ========================

		// /requestPasswordReset (post) body { usernameOrEmail, password }
		requestPasswordReset: builder.mutation({
			query: ({ usernameOrEmail, password }) => ({
				url: `/users/requestPasswordReset`,
				method: "POST",
				body: { usernameOrEmail, password },
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
				};
			},
		}),

		// ========================
		// EDUCATION MANAGEMENT
		// ========================

		// /addEducation/:userId (patch) -> body { educationData(as object) }
		addEducation: builder.mutation({
			query: ({ userId, educationData }) => ({
				url: `/users/addEducation/${userId}`,
				method: "PATCH",
				body: { educationData },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: (result, error, { userId }) => [
				{ type: "User", id: userId },
				{ type: "Profile", id: userId },
				{ type: "Education", id: userId },
			],
		}),

		// /updateEducation/:educationId (patch)
		updateEducation: builder.mutation({
			query: ({ educationId, educationData }) => ({
				url: `/users/updateEducation/${educationId}`,
				method: "PATCH",
				body: educationData,
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile", "Education"],
		}),

		// /deleteEducation/:educationId (delete)
		deleteEducation: builder.mutation({
			query: (educationId) => ({
				url: `/users/deleteEducation/${educationId}`,
				method: "DELETE",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile", "Education"],
		}),

		// ========================
		// EXPERIENCE MANAGEMENT
		// ========================

		// /addExperience/:userId (patch)
		addExperience: builder.mutation({
			query: ({ userId, experienceData }) => ({
				url: `/users/addExperience/${userId}`,
				method: "PATCH",
				body: { experienceData },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: (result, error, { userId }) => [
				{ type: "User", id: userId },
				{ type: "Profile", id: userId },
				{ type: "Experience", id: userId },
			],
		}),

		// /updateExperience/:experienceId (patch)
		updateExperience: builder.mutation({
			query: ({ experienceId, experienceData }) => ({
				url: `/users/updateExperience/${experienceId}`,
				method: "PATCH",
				body: experienceData,
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile", "Experience"],
		}),

		// /deleteExperience/:experienceId (delete)
		deleteExperience: builder.mutation({
			query: (experienceId) => ({
				url: `/users/deleteExperience/${experienceId}`,
				method: "DELETE",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: ["User", "Profile", "Experience"],
		}),

		// ========================
		// USER ASSOCIATIONS
		// ========================

		// /addStartUpToUser (patch) -> body { userId, startUpId }
		addStartUpToUser: builder.mutation({
			query: ({ userId, startUpId }) => ({
				url: `/users/addStartUpToUser`,
				method: "PATCH",
				body: { userId, startUpId },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: (result, error, { userId }) => [
				{ type: "User", id: userId },
				{ type: "Profile", id: userId },
			],
		}),

		// /addUserAsInvestor (patch) -> body { userId, investorId }
		addUserAsInvestor: builder.mutation({
			query: ({ userId, investorId }) => ({
				url: `/users/addUserAsInvestor`,
				method: "PATCH",
				body: { userId, investorId },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
			invalidatesTags: (result, error, { userId }) => [
				{ type: "User", id: userId },
				{ type: "Profile", id: userId },
			],
		}),

		// ========================
		// USER SUBSCRIPTION & ANALYTICS
		// ========================

		// /getUserSubscriptionDetails (get)
		getUserSubscriptionDetails: builder.query({
			query: () => ({
				url: `/users/getUserSubscriptionDetails`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
				};
			},
			providesTags: ["Subscription"],
			keepUnusedDataFor: 300,
		}),

		// /getUserAnalytics (get) -> in query timePeriod = req.query.timePeriod || "all"
		getUserAnalytics: builder.query({
			query: ({ timePeriod = "all" } = {}) => {
				const params = new URLSearchParams();
				if (timePeriod) {
					params.append("timePeriod", timePeriod);
				}

				return {
					url: `/users/getUserAnalytics?${params.toString()}`,
					method: "GET",
				};
			},
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
				};
			},
			providesTags: ["Analytics"],
			keepUnusedDataFor: 180,
			serializeQueryArgs: ({ endpointName, queryArgs }) => {
				return `${endpointName}-${queryArgs?.timePeriod || "all"}`;
			},
		}),

		// ========================
		// ONELINK APIS
		// ========================

		// /createSecretKey (post) -> in body { secretOneLinkKey }
		createSecretKey: builder.mutation({
			query: ({ secretOneLinkKey }) => ({
				url: `/users/createSecretKey`,
				method: "POST",
				body: { secretOneLinkKey },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
		}),

		// /updateSecretKey (post) -> in body { oldSecretKey, newSecretKey }
		updateSecretKey: builder.mutation({
			query: ({ oldSecretKey, newSecretKey }) => ({
				url: `/users/updateSecretKey`,
				method: "POST",
				body: { oldSecretKey, newSecretKey },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
		}),

		// /validateSecretKey (post) -> in body { oneLinkId, secretOneLinkKey }
		validateSecretKey: builder.mutation({
			query: ({ oneLinkId, secretOneLinkKey }) => ({
				url: `/users/validateSecretKey`,
				method: "POST",
				body: { oneLinkId, secretOneLinkKey },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
					status: response.status,
				};
			},
		}),
	}),
});

export const {
	// User Profile Queries
	useGetUserByIdQuery,
	useGetFounderProfilePageDataQuery,
	useSearchUsersQuery,

	// User Profile Mutations
	useUpdateUserByIdMutation,
	useSaveRequiredDataMutation,
	useUpdateFounderMutation,
	useDeleteAccountMutation,

	// Password Management
	useRequestPasswordResetMutation,

	// Education Management
	useAddEducationMutation,
	useUpdateEducationMutation,
	useDeleteEducationMutation,

	// Experience Management
	useAddExperienceMutation,
	useUpdateExperienceMutation,
	useDeleteExperienceMutation,

	// User Associations
	useAddStartUpToUserMutation,
	useAddUserAsInvestorMutation,

	// Subscription & Analytics
	useGetUserSubscriptionDetailsQuery,
	useGetUserAnalyticsQuery,

	// OneLink APIs
	useCreateSecretKeyMutation,
	useUpdateSecretKeyMutation,
	useValidateSecretKeyMutation,
} = userApi;
