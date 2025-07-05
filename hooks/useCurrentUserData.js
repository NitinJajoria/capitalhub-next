import { useSelector } from "react-redux";
import {
	selectUser,
	selectIsAuthenticated,
	selectUserType,
	selectFullName,
	selectUserId,
	selectUserName,
	selectUserEmail,
	selectProfilePic,
	selectPhoneNumber,
	selectIsSubscribed,
	selectOneLinkId,
	selectStartupId,
	selectIsAdmin,
	selectDesignation,
} from "@/redux/slices/authSlice.js";

export const useCurrentUserData = () => {
	const user = useSelector(selectUser);
	const isAuthenticated = useSelector(selectIsAuthenticated);
	const isAdmin = useSelector(selectIsAdmin);
	const fullName = useSelector(selectFullName);
	const userId = useSelector(selectUserId);
	const userName = useSelector(selectUserName);
	const email = useSelector(selectUserEmail);
	const profilePic = useSelector(selectProfilePic);
	const phoneNumber = useSelector(selectPhoneNumber);
	const isSubscribed = useSelector(selectIsSubscribed);
	const oneLinkId = useSelector(selectOneLinkId);
	const startupId = useSelector(selectStartupId);
	const userType = useSelector(selectUserType);
	const designation = useSelector(selectDesignation);
	return {
		user,
		isAuthenticated,
		isAdmin,
		fullName,
		userId,
		userName,
		email,
		profilePic,
		phoneNumber,
		isSubscribed,
		oneLinkId,
		startupId,
		userType,
		designation,
	};
};
