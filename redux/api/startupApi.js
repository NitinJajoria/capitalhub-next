import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const startupApi = createApi({
  reducerPath: "startupApi",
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
    "Startup",
    "MemberRequest",
    "OneLinkRequest",
    "Document",
    "Folder",
    "Events",
	"Availability",
    "Notification",
  ],

  endpoints: (builder) => ({
    // ========================
    // STARTUP QUERIES
    // ========================

    // /getStartupByFounderId/:founderId (get)
    getStartupByFounderId: builder.query({
      query: (founderId) => ({
        url: `/startup/getStartupByFounderId/${founderId}`,
        method: "GET",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
        };
      },
      providesTags: (result, error, founderId) => [
        { type: "Startup", id: founderId },
      ],
      keepUnusedDataFor: 300,
    }),

    // /searchStartUps/:searchQuery (get)
    searchStartUps: builder.query({
      query: ({ searchQuery }) => {
        return {
          url: `/startup/searchStartUps/${searchQuery}}`,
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
    // MEMBER AFFILIATION REQUESTS
    // ========================

    // /sendMemberAffiliationRequest (post)
    sendMemberAffiliationRequest: builder.mutation({
      query: (requestData) => ({
        url: `/startup/sendMemberAffiliationRequest`,
        method: "POST",
        body: requestData,
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["MemberRequest"],
    }),

    // /getMemberAffiliationRequests (get)
    getMemberAffiliationRequests: builder.query({
      query: () => ({
        url: `/startup/getMemberAffiliationRequests`,
        method: "GET",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || [],
          message: response.message,
        };
      },
      providesTags: ["MemberRequest"],
      keepUnusedDataFor: 180,
    }),

    // /updateMemberAffiliationRequest (patch)
    updateMemberAffiliationRequest: builder.mutation({
      query: ({ startUpId, requestId, status }) => ({
        url: `/startup/updateMemberAffiliationRequest`,
        method: "PATCH",
        body: { startUpId, requestId, status },
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["MemberRequest", "Startup"],
    }),

		// /getAllUsersWithThisStartup/:startUpId (get)
		getAllUsersWithThisStartup: builder.query({
			query: (startUpId) => ({
				url: `/startup/getAllUsersWithThisStartup/${startUpId}`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || [],
					message: response.message,
				};
			},
			providesTags: ["MemberRequest"],
			keepUnusedDataFor: 180,
		}),

    // ========================
    // STARTUP MUTATIONS
    // ========================

		// /onelinkDetails (get) - use this to get all onelink details / data - if user type is startup response in data will be {startUpId, name, oneLink, introductoryMessage, previousIntroductoryMessage, secretOneLinkKey} if user type is investor {investorId, name, oneLink, introductoryMessage, previousIntroductoryMessage, thesis, investmentPhilosophy}
		getOneLinkDetails: builder.query({
			query: () => ({
				url: `/startup/onelinkDetails`,
				method: "GET",
			}),
			transformResponse: (response) => {
				return {
					data: response.data || {},
					message: response.message,
				};
			},
		}),

    // /introMessage (patch)
    updateIntroMessage: builder.mutation({
      query: ({ introductoryMessage }) => ({
        url: `/startup/introMessage`,
        method: "PATCH",
        body: { introductoryMessage },
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["Startup"],
    }),

    // ========================
    // ONELINK APIS
    // ========================

    // Create startup (POST /startup/create)
    createStartup: builder.mutation({
      query: (startupData) => ({
        url: `/startup/create`,
        method: "POST",
        body: startupData,
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["Startup"],
    }),

    // Update startup (PATCH /startup/update/:startupId)
    updateStartup: builder.mutation({
      query: ({ startupId, ...updateData }) => ({
        url: `/startup/update/${startupId}`,
        method: "PATCH",
        body: updateData,
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: (result, error, { startupId }) => [
        { type: "Startup", id: startupId },
        "Startup",
      ],
    }),

    // Delete startup (DELETE /startup/delete/:startupId)
    deleteStartup: builder.mutation({
      query: (startupId) => ({
        url: `/startup/delete/${startupId}`,
        method: "DELETE",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["Startup"],
    }),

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

    // ========================
    // ONELINK REQUESTS
    // ========================

    // /sendOneLinkRequest (post)
    sendOneLinkRequest: builder.mutation({
      query: ({ startUpId }) => ({
        url: `/startup/sendOneLinkRequest`,
        method: "POST",
        body: { startUpId },
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["OneLinkRequest"],
    }),

    // /getOneLinkRequest/:startUpId (get)
    getOneLinkRequest: builder.query({
      query: (startUpId) => ({
        url: `/startup/getOneLinkRequest/${startUpId}`,
        method: "GET",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
        };
      },
      providesTags: (result, error, startUpId) => [
        { type: "OneLinkRequest", id: startUpId },
      ],
      keepUnusedDataFor: 180,
    }),

    // /approveOneLinkRequest (post)
    approveOneLinkRequest: builder.mutation({
      query: ({ startUpId, requestId }) => ({
        url: `/startup/approveOneLinkRequest`,
        method: "POST",
        body: { startUpId, requestId },
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: (result, error, { startUpId }) => [
        { type: "OneLinkRequest", id: startUpId },
        "OneLinkRequest",
      ],
    }),

    // /rejectOneLinkRequest (post)
    rejectOneLinkRequest: builder.mutation({
      query: ({ startUpId, requestId }) => ({
        url: `/startup/rejectOneLinkRequest`,
        method: "POST",
        body: { startUpId, requestId },
      }),
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: (result, error, { startUpId }) => [
        { type: "OneLinkRequest", id: startUpId },
        "OneLinkRequest",
      ],
    }),

    // ========================
    // DOCUMENTATION APIS
    // ========================

    // /getFolderByUser (get)
    getFolderByUser: builder.query({
      query: () => ({
        url: `/documentation/getFolderByUser`,
        method: "GET",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || [],
          message: response.message,
        };
      },
      providesTags: ["Folder"],
      keepUnusedDataFor: 300,
    }),

    // /getDocumentsByUser (post)
    getDocumentsByUser: builder.mutation({
      query: ({ userId, folder_name }) => ({
        url: `/documentation/getDocumentsByUser`,
        method: "POST",
        body: { userId, folder_name },
      }),
      transformResponse: (response) => {
        return {
          data: response.data || [],
          message: response.message,
          status: response.status,
        };
      },
    }),

    // /uploadDocument (post)
    uploadDocument: builder.mutation({
      query: ({ folder_name, files }) => {
        const formData = new FormData();
        formData.append("folder_name", folder_name);

        // Handle multiple files
        if (Array.isArray(files)) {
          files.forEach((file) => {
            formData.append("files", file);
          });
        } else {
          formData.append("files", files);
        }

        return {
          url: `/documentation/uploadDocument`,
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (response) => {
        return {
          data: response.data || {},
          message: response.message,
          status: response.status,
        };
      },
      invalidatesTags: ["Document", "Folder"],
    }),

    // ========================
    // Meeting APIS
    // ========================

    // /getMeetingByUser (get)
    getEventsByUser: builder.query({
      query: () => ({
        url: `/meetings/getEvents`,
        method: "GET",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || [],
          message: response.message,
        };
      },
      providesTags: ["Events"],
      keepUnusedDataFor: 300,
    }),
    getAvailabilityByUser: builder.query({
      query: () => ({
        url: `/meetings/getAvailability`,
        method: "GET",
      }),
      transformResponse: (response) => {
        return {
          data: response.data || [],
          message: response.message,
        };
      },
      providesTags: ["Availability"],
      keepUnusedDataFor: 300,
    }),

    // ========================
    // NOTIFICATIONS APIS
    // ========================

    // /getNotificationByUser (get)

    getNotificationByUser: builder.query({
      query: (userId) => {
        // Add validation
        if (!userId || typeof userId !== "string") {
          throw new Error("Invalid userId provided");
        }

        return {
          url: `/notification/getNotification/${userId}`,
          method: "GET",
        };
      },
      transformResponse: (response) => {
        return {
          data: response.data || [],
          status: response.status,
          message: response.message,
        };
      },
      providesTags: ["Notification"],
      keepUnusedDataFor: 300,
    }),

    // Mark notifications as read
    markNotificationAsRead: builder.mutation({
      query: (notificationId) => {
        if (!notificationId || typeof notificationId !== "string") {
          throw new Error("Invalid notificationId provided");
        }
        return {
          url: `/notification/markMessageAsRead/${notificationId}`,
          method: "PATCH",
        };
      },
      invalidatesTags: ["Notification"],
    }),

    // Mark all notifications as read
    markAllNotificationsAsRead: builder.mutation({
      query: () => ({
        url: `/notification/markAllNotificationsAsRead`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  // Startup Queries
  useGetStartupByFounderIdQuery,
  useSearchStartUpsQuery,

  // Member Affiliation Requests
  useSendMemberAffiliationRequestMutation,
  useGetMemberAffiliationRequestsQuery,
  useUpdateMemberAffiliationRequestMutation,
	useGetAllUsersWithThisStartupQuery,

  // Startup Mutations
  useCreateStartupMutation,
  useUpdateStartupMutation,
  useDeleteStartupMutation,
  useUpdateIntroMessageMutation,

  // OneLink APIs
  useCreateSecretKeyMutation,
  useUpdateSecretKeyMutation,
  useValidateSecretKeyMutation,
	useGetOneLinkDetailsQuery,

  // OneLink Requests
  useSendOneLinkRequestMutation,
  useGetOneLinkRequestQuery,
  useApproveOneLinkRequestMutation,
  useRejectOneLinkRequestMutation,

  // Documentation APIs
  useGetFolderByUserQuery,
  useGetDocumentsByUserMutation,
  useUploadDocumentMutation,

  // Meeting APIs
  useGetEventsByUserQuery,
  useGetAvailabilityByUserQuery,
  // Notification APIs
  useGetNotificationByUserQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
} = startupApi;
