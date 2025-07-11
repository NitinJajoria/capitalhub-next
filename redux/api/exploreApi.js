import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const exploreApi = createApi({
	reducerPath: "exploreApi",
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
		// timeout: 10000,
	}),

	endpoints: (builder) => ({
		// get Explore Data by type with filters and search
		getExploreData: builder.query({
			query: ({
				type,
				filters = {},
				searchQuery = "",
				aiMessage = "",
				page = 1,
			}) => {
				// Build query parameters
				const params = new URLSearchParams();
				params.append("type", type);

				// Add search query if provided
				if (searchQuery) {
					params.append("searchQuery", searchQuery);
				}

				// Add AI message if provided
				if (aiMessage) {
					params.append("aiMessage", aiMessage);
				}

				// Add page if provided
				if (page) {
					params.append("page", page);
				}

				// Create a shallow copy to avoid mutating the original filters object
				const sanitizedFilters = { ...filters };
				if ('search' in sanitizedFilters) {
					delete sanitizedFilters.search;
				}
				// Ensure filter keys match backend expectations (e.g., sector, city, size, etc.)
				Object.entries(sanitizedFilters).forEach(([key, value]) => {
					if (Array.isArray(value)) {
						value.forEach((v) => {
							if (v && v !== "") params.append(key, v);
						});
					} else if (value && value !== "") {
						params.append(key, value);
					}
				});

				return {
					url: `/users/explore?${params.toString()}`,
					method: "GET",
				};
			},

			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
					totalPages: response.totalPages,
					totalResults: response.total,
					currentPage: response.page,
				};
			},

			// Keep data fresh for 5 minutes
			keepUnusedDataFor: 300,
		}),

		// get Explore filters by type
		getExploreFilters: builder.query({
			query: (type) => ({
				url: `/users/exploreFilters?type=${type}`,
				method: "GET",
			}),

			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data,
					message: response.message,
					status: response.status,
				};
			},

			// Cache filters for longer since they don't change often
			keepUnusedDataFor: 600,
		}),
	}),
});

export const { useGetExploreDataQuery, useGetExploreFiltersQuery } = exploreApi;
