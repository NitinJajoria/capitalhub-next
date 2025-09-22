import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const meetingApi = createApi({
	reducerPath: "meetingApi",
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
		// All below routes start with /meetings
		// /getAvailability (get)
		// /updateAvailability (post) -> in body dayAvailability [{day, startTime, endTime}]
		// /createEvent (post) -> in body {title, description, duration, eventType, price, discount, discount, communityId}
		// /getEvents (get)
		// /disableEvent/:eventId (patch)
		// /updateEvent/:eventId (patch)
		// /cancelScheduledMeeting/:meetingId (delete)
		// /getALLScheduledMeetings/:meetingType (get)
		// /scheduleMeeting/:eventId (post) -> in body { date, startTime, endTime, name, email, additionalInfo = "" }
		// /createPaymentSession (post) -> in body {paymentAmount, name, email, phoneNumber}
		// /verifyPayment (post) -> in body {orderId}

    // All below routes start with /webinars
    // /getWebinarsByCommunityId/:communityId (get)
    // /createWebinar (post) -> in body {image, title, description, startTime, endTime}
    // /getWebinars (get)
    // /deleteWebinar/:id (delete)
    // /disableWebinar/:id (patch)
    // /updateWebinar/:id (patch) -> in body {image, title, description, startTime, endTime}
    // /bookWebinar/:webinarId (post) -> in body {name, email, mobile, orderId, paymentId, paymentStatus, paymentTime, paymentAmount}

    // All below routes start with /priorityDM
    
	}),
});

export const { useSendOtpMutation } = meetingApi;
