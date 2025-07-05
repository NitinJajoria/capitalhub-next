import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const connectionApi = createApi({
	reducerPath: "connectionApi",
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
		"Connections",
		"PendingRequests",
		"SentRequests",
		"Recommendations",
	],

	endpoints: (builder) => ({
		// /connections

		// /sendConnectionRequest/:otherUserId (post)
		sendConnectionRequest: builder.mutation({
			query: (otherUserId) => ({
				url: `/connections/sendConnectionRequest/${otherUserId}`,
				method: "POST",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
					data: response.data,
				};
			},
			// Optimistically update recommendations to remove the user
			async onQueryStarted(
				otherUserId,
				{ dispatch, queryFulfilled, getState }
			) {
				const userId = getState().auth?.user?._id;

				// Optimistically update recommendations
				const patchResult = dispatch(
					connectionApi.util.updateQueryData(
						"getRecommendations",
						userId,
						(draft) => {
							if (draft.data) {
								draft.data = draft.data.filter(
									(user) => user._id !== otherUserId
								);
							}
						}
					)
				);

				try {
					await queryFulfilled;
					// Invalidate sent requests to refresh the list
					dispatch(connectionApi.util.invalidateTags(["SentRequests"]));
				} catch (error) {
					// Revert optimistic update on error
					patchResult.undo();
				}
			},
		}),

		// /getSentPendingConnectionRequests (get)
		getSentPendingConnectionRequests: builder.query({
			query: () => ({
				url: `/connections/getSentPendingConnectionRequests`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
				};
			},
			providesTags: ["SentRequests"],
			keepUnusedDataFor: 300,
		}),

		// /cancelConnectionRequest/:connectionId (delete)
		cancelConnectionRequest: builder.mutation({
			query: (connectionId) => ({
				url: `/connections/cancelConnectionRequest/${connectionId}`,
				method: "DELETE",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
					data: response.data,
				};
			},
			// Optimistically remove from sent requests
			async onQueryStarted(connectionId, { dispatch, queryFulfilled }) {
				const patchResult = dispatch(
					connectionApi.util.updateQueryData(
						"getSentPendingConnectionRequests",
						undefined,
						(draft) => {
							if (draft.data) {
								draft.data = draft.data.filter(
									(req) => req._id !== connectionId
								);
							}
						}
					)
				);

				try {
					await queryFulfilled;
				} catch (error) {
					// Revert optimistic update on error
					patchResult.undo();
				}
			},
		}),

		// /getPendingConnectionRequests/ (get)
		getPendingConnectionRequests: builder.query({
			query: () => ({
				url: `/connections/getPendingConnectionRequests`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
				};
			},
			providesTags: ["PendingRequests"],
			keepUnusedDataFor: 300,
		}),

		// /acceptConnectionRequest/:connectionId (patch)
		acceptConnectionRequest: builder.mutation({
			query: (connectionId) => ({
				url: `/connections/acceptConnectionRequest/${connectionId}`,
				method: "PATCH",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
					data: response.data,
				};
			},
			// Optimistically remove from pending requests and invalidate connections
			async onQueryStarted(connectionId, { dispatch, queryFulfilled }) {
				const patchResult = dispatch(
					connectionApi.util.updateQueryData(
						"getPendingConnectionRequests",
						undefined,
						(draft) => {
							if (draft.data) {
								draft.data = draft.data.filter(
									(req) => req._id !== connectionId
								);
							}
						}
					)
				);

				try {
					await queryFulfilled;
					// Invalidate connections list to refresh
					dispatch(connectionApi.util.invalidateTags(["Connections"]));
				} catch (error) {
					// Revert optimistic update on error
					patchResult.undo();
				}
			},
		}),

		// /rejectConnectionRequest/:connectionId (patch)
		rejectConnectionRequest: builder.mutation({
			query: (connectionId) => ({
				url: `/connections/rejectConnectionRequest/${connectionId}`,
				method: "PATCH",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
					data: response.data,
				};
			},
			// Optimistically remove from pending requests
			async onQueryStarted(connectionId, { dispatch, queryFulfilled }) {
				const patchResult = dispatch(
					connectionApi.util.updateQueryData(
						"getPendingConnectionRequests",
						undefined,
						(draft) => {
							if (draft.data) {
								draft.data = draft.data.filter(
									(req) => req._id !== connectionId
								);
							}
						}
					)
				);

				try {
					await queryFulfilled;
				} catch (error) {
					// Revert optimistic update on error
					patchResult.undo();
				}
			},
		}),

		// /getUserConnections/:userId (get)
		getUserConnections: builder.query({
			query: (userId) => ({
				url: `/connections/getUserConnections/${userId}`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
				};
			},
			providesTags: ["Connections"],
			keepUnusedDataFor: 300,
		}),

		// /removeConnection/:otherUserId (delete)
		removeConnection: builder.mutation({
			query: (otherUserId) => ({
				url: `/connections/removeConnection/${otherUserId}`,
				method: "DELETE",
			}),
			transformResponse: (response) => {
				return {
					message: response.message,
					status: response.status,
					data: response.data,
				};
			},
			// Optimistically remove from connections list
			async onQueryStarted(
				otherUserId,
				{ dispatch, queryFulfilled, getState }
			) {
				const userId = getState().auth?.user?._id;
				const patchResults = [];

				// Update all getUserConnections cache entries
				const state = getState();
				const apiState = state[connectionApi.reducerPath];

				Object.keys(apiState.queries).forEach((queryKey) => {
					if (queryKey.startsWith("getUserConnections")) {
						const patchResult = dispatch(
							connectionApi.util.updateQueryData(
								"getUserConnections",
								userId,
								(draft) => {
									if (draft.data) {
										draft.data = draft.data.filter(
											(connection) =>
												connection._id !== otherUserId &&
												connection.userId !== otherUserId
										);
									}
								}
							)
						);
						patchResults.push(patchResult);
					}
				});

				try {
					await queryFulfilled;
				} catch (error) {
					// Revert optimistic updates on error
					patchResults.forEach((patchResult) => patchResult.undo());
				}
			},
		}),

		// /getRecommendations/:userId (get)
		getRecommendations: builder.query({
			query: (userId) => ({
				url: `/connections/getRecommendations/${userId}`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
				};
			},
			providesTags: ["Recommendations"],
			keepUnusedDataFor: 300,
		}),

		// /searchConnections (get) -> in query { search }
		searchConnections: builder.query({
			query: ({ search, page = 1, limit = 10 }) => {
				const params = new URLSearchParams();

				if (search) {
					params.append("search", search);
				}
				if (page) {
					params.append("page", page);
				}
				if (limit) {
					params.append("limit", limit);
				}

				return {
					url: `/connections/searchConnections?${params.toString()}`,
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
			// Keep data fresh for 2 minutes since search results can change
			keepUnusedDataFor: 120,

			// Serialize query args to ensure each search is cached separately
			serializeQueryArgs: ({ endpointName, queryArgs }) => {
				return `${endpointName}-${queryArgs.search || ""}-${
					queryArgs.page || 1
				}`;
			},
		}),
	}),
});

export const {
	useSendConnectionRequestMutation,
	useGetSentPendingConnectionRequestsQuery,
	useCancelConnectionRequestMutation,
	useGetPendingConnectionRequestsQuery,
	useAcceptConnectionRequestMutation,
	useRejectConnectionRequestMutation,
	useGetUserConnectionsQuery,
	useRemoveConnectionMutation,
	useGetRecommendationsQuery,
	useSearchConnectionsQuery,
} = connectionApi;
