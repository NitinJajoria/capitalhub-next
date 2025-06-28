import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	user: null,
	token: null,
	isAuthenticated: false,
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setUser: (state, action) => {
			const { token, ...userData } = action.payload;
			state.user = userData;
			state.token = token || null;
			state.isAuthenticated = true;
		},
		clearUser: (state) => {
			state.user = null;
			state.token = null;
			state.isAuthenticated = false;
		},
		setToken: (state, action) => {
			state.token = action.payload;
		},
	},
});

export const { setUser, clearUser, setToken } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectToken = (state) => state.auth.token;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;

export const selectUserType = (state) =>
	state.auth.user?.isInvestor === "true" ? "investor" : "startup";
export const selectFullName = (state) =>
	state.auth.user?.firstName + " " + state.auth.user?.lastName;
export const selectUserEmail = (state) => state.auth.user?.email;
export const selectUserId = (state) => state.auth.user?._id;
export const selectProfilePic = (state) => state.auth.user?.profilePicture;
export const selectPhoneNumber = (state) => state.auth.user?.phoneNumber;
export const selectIsSubscribed = (state) => state.auth.user?.isSubscribed;
export const selectOneLinkId = (state) => state.auth.user?.oneLinkId;
export const selectUserName = (state) => state.auth.user?.userName;
export const selectStartupId = (state) => state.auth.user?.startUp;
export const selectIsAdmin = (state) => state.auth.user?.isAdmin;
export const selectDesignation = (state) => state.auth.user?.designation;
