import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postApi = createApi({
	reducerPath: "postApi",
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
	tagTypes: ["Post"],
	endpoints: (builder) => ({
		// get public posts by page as query
		getPublicPosts: builder.query({
			query: (page = 1) => {
				// Build query parameters
				const params = new URLSearchParams();

				// Add page if provided
				if (page) {
					params.append("page", page);
				}

				return {
					url: `/api/posts/getPublicPosts?${params.toString()}`,
					method: "GET",
				};
			},

			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
				};
			},

			// Keep data fresh for 5 minutes
			keepUnusedDataFor: 300,
			providesTags: ["Post"],

			// Important: This ensures each page request is treated as a separate cache entry
			serializeQueryArgs: ({ endpointName, queryArgs }) => {
				return `${endpointName}-${queryArgs}`;
			},

			// Merge new data with existing data for infinite scroll
			forceRefetch({ currentArg, previousArg }) {
				return currentArg !== previousArg;
			},
		}),

		// /likeUnlikePost/:postId
		likeUnlikePost: builder.mutation({
			query: (postId) => ({
				url: `/api/posts/likeUnlikePost/${postId}`,
				method: "POST",
			}),

			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},

			// Optimistically update the cache
			async onQueryStarted(postId, { dispatch, queryFulfilled, getState }) {
				// Get current user ID (you might need to adjust this based on your auth state structure)
				const userId = getState().auth?.user?._id;

				// Optimistically update all cached post queries
				const patchResults = [];

				// Update all getPublicPosts cache entries
				const state = getState();
				const apiState = state[postApi.reducerPath];

				Object.keys(apiState.queries).forEach((queryKey) => {
					if (queryKey.startsWith("getPublicPosts")) {
						const patchResult = dispatch(
							postApi.util.updateQueryData(
								"getPublicPosts",
								Number.parseInt(queryKey.split("-")[1]) || 1,
								(draft) => {
									const post = draft.data.find((p) => p.postId === postId);
									if (post) {
										post.isLiked = !post.isLiked;
										post.likeCount = post.isLiked
											? (post.likeCount || 0) + 1
											: Math.max((post.likeCount || 0) - 1, 0);
									}
								}
							)
						);
						patchResults.push(patchResult);
					}
				});

				try {
					await queryFulfilled;
				} catch {
					// Revert optimistic updates on error
					patchResults.forEach((patchResult) => patchResult.undo());
				}
			},
		}),

		// /savePost/:postId (patch), also send data in body of request (userId and collectionName)
		savePost: builder.mutation({
			query: ({ postId, userId, collectionName = "mySavedPosts" }) => ({
				url: `/api/posts/savePost/${postId}`,
				method: "PATCH",
				body: {
					userId: userId,
					collectionName: collectionName,
				},
			}),
			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},

			// Optimistically update the cache
			async onQueryStarted({ postId }, { dispatch, queryFulfilled, getState }) {
				// Optimistically update all cached post queries
				const patchResults = [];

				// Update all getPublicPosts cache entries
				const state = getState();
				const apiState = state[postApi.reducerPath];

				Object.keys(apiState.queries).forEach((queryKey) => {
					if (queryKey.startsWith("getPublicPosts")) {
						const patchResult = dispatch(
							postApi.util.updateQueryData(
								"getPublicPosts",
								Number.parseInt(queryKey.split("-")[1]) || 1,
								(draft) => {
									const post = draft.data.find((p) => p.postId === postId);
									if (post) {
										post.isSaved = true;
									}
								}
							)
						);
						patchResults.push(patchResult);
					}
				});

				try {
					await queryFulfilled;
				} catch {
					// Revert optimistic updates on error
					patchResults.forEach((patchResult) => patchResult.undo());
				}
			},
		}),

		// /unsavedPost/:postId (patch) postId in body
		unsavePost: builder.mutation({
			query: (postId) => ({
				url: `/api/posts/unsavePost`,
				method: "PATCH",
				body: { postId },
			}),
			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},

			// Optimistically update the cache
			async onQueryStarted(postId, { dispatch, queryFulfilled, getState }) {
				// Optimistically update all cached post queries
				const patchResults = [];

				// Update all getPublicPosts cache entries
				const state = getState();
				const apiState = state[postApi.reducerPath];

				Object.keys(apiState.queries).forEach((queryKey) => {
					if (queryKey.startsWith("getPublicPosts")) {
						const patchResult = dispatch(
							postApi.util.updateQueryData(
								"getPublicPosts",
								Number.parseInt(queryKey.split("-")[1]) || 1,
								(draft) => {
									const post = draft.data.find((p) => p.postId === postId);
									if (post) {
										post.isSaved = false;
									}
								}
							)
						);
						patchResults.push(patchResult);
					}
				});

				try {
					await queryFulfilled;
				} catch {
					// Revert optimistic updates on error
					patchResults.forEach((patchResult) => patchResult.undo());
				}
			},
		}),

		// /vote (patch) in body (postId, optionId)
		vote: builder.mutation({
			query: ({ postId, optionId }) => ({
				url: `/api/posts/vote`,
				method: "PATCH",
				body: { postId, optionId },
			}),
			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},

			// Optimistically update the cache
			async onQueryStarted(
				{ postId, optionId },
				{ dispatch, queryFulfilled, getState }
			) {
				const userId = getState().auth?.user?._id;

				// Optimistically update all cached post queries
				const patchResults = [];
				const state = getState();
				const apiState = state[postApi.reducerPath];

				Object.keys(apiState.queries).forEach((queryKey) => {
					if (queryKey.startsWith("getPublicPosts")) {
						const patchResult = dispatch(
							postApi.util.updateQueryData(
								"getPublicPosts",
								Number.parseInt(queryKey.split("-")[1]) || 1,
								(draft) => {
									const post = draft.data.find((p) => p.postId === postId);
									if (post && post.pollOptions) {
										const option = post.pollOptions.find(
											(opt) => opt._id === optionId
										);
										if (option) {
											const hasVoted = option.hasVoted;
											// Toggle vote optimistically
											option.hasVoted = !hasVoted;
											option.numberOfVotes = hasVoted
												? Math.max(option.numberOfVotes - 1, 0)
												: option.numberOfVotes + 1;
										}
									}
								}
							)
						);
						patchResults.push(patchResult);
					}
				});

				try {
					const result = await queryFulfilled;

					// If successful, update with actual server response
					Object.keys(apiState.queries).forEach((queryKey) => {
						if (queryKey.startsWith("getPublicPosts")) {
							dispatch(
								postApi.util.updateQueryData(
									"getPublicPosts",
									Number.parseInt(queryKey.split("-")[1]) || 1,
									(draft) => {
										const post = draft.data.find((p) => p.postId === postId);
										if (post && result.data.pollOptions) {
											post.pollOptions = result.data.pollOptions;
										}
									}
								)
							);
						}
					});
				} catch (error) {
					// Revert optimistic updates on error
					patchResults.forEach((patchResult) => patchResult.undo());
				}
			},
		}),

		// /comment/:postId, body { userId, text }
		postComment: builder.mutation({
			query: ({ postId, userId, text }) => ({
				url: `/api/posts/comment/${postId}`,
				method: "POST",
				body: { userId, text },
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},

			// Optimistic update for posting comments
			async onQueryStarted({ postId }, { dispatch, queryFulfilled, getState }) {
				// We'll invalidate the cache after successful comment post
				// This ensures we get the latest comments from the server
				try {
					await queryFulfilled;

					// Invalidate and refetch posts to get updated comments
					dispatch(postApi.util.invalidateTags(["Post"]));
				} catch (error) {
					console.error("Failed to post comment:", error);
				}
			},
		}),

		// /toggleLikeComment/:postId/:commentId
		toggleLikeComment: builder.mutation({
			query: ({ postId, commentId }) => ({
				url: `/api/posts/toggleLikeComment/${postId}/${commentId}`,
				method: "post",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},

			// Optimistic update for comment likes
			async onQueryStarted(
				{ postId, commentId },
				{ dispatch, queryFulfilled, getState }
			) {
				const patchResults = [];
				const state = getState();
				const apiState = state[postApi.reducerPath];

				// Optimistically update all cached post queries
				Object.keys(apiState.queries).forEach((queryKey) => {
					if (queryKey.startsWith("getPublicPosts")) {
						const patchResult = dispatch(
							postApi.util.updateQueryData(
								"getPublicPosts",
								Number.parseInt(queryKey.split("-")[1]) || 1,
								(draft) => {
									const post = draft.data.find((p) => p.postId === postId);
									if (post && post.comments) {
										const comment = post.comments.find(
											(c) => c._id === commentId
										);
										if (comment) {
											// Toggle like status optimistically
											comment.isLiked = !comment.isLiked;
											comment.likesCount = comment.isLiked
												? (comment.likesCount || 0) + 1
												: Math.max((comment.likesCount || 0) - 1, 0);
										}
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
					console.error("Failed to toggle comment like:", error);
				}
			},
		}),

		// /deleteComment/:postId/:commentId
		deleteComment: builder.mutation({
			query: ({ postId, commentId }) => ({
				url: `/api/posts/comment/${postId}/${commentId}`,
				method: "DELETE",
			}),
			transformResponse: (response) => {
				// Transform the response to ensure consistent structure
				return {
					data: response.data || [],
					message: response.message,
					status: response.status,
				};
			},
		}),
	}),
});

export const {
	useGetPublicPostsQuery,
	useLikeUnlikePostMutation,
	useSavePostMutation,
	useUnsavePostMutation,
	useVoteMutation,
	usePostCommentMutation,
	useDeleteCommentMutation,
	useToggleLikeCommentMutation,
} = postApi;
