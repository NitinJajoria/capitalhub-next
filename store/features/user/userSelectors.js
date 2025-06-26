// store/user/userSelectors.js

export const selectIsInvestor = (state) =>
	state.user.loggedInUser?.isInvestor === "true";
export const selectLoggedInUserId = (state) => state.user.loggedInUser?._id;
export const selectUserFullName = (state) =>
	`${state.user.loggedInUser?.firstName || ""} ${
		state.user.loggedInUser?.lastName || ""
	}`.trim();
export const selectUserCompanyData = (state) => state.user.company;
export const selectUnreadNotifications = (state) =>
	state.user.unreadNotifications;

// Add more selectors as needed...
