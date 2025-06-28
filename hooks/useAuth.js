import { useSelector } from "react-redux";
import {
	selectUser,
	selectToken,
	selectIsAuthenticated,
} from "@/redux/slices/authSlice.js";

export const useAuth = () => {
	const user = useSelector(selectUser);
	const token = useSelector(selectToken);
	const isAuthenticated = useSelector(selectIsAuthenticated);

	return {
		user,
		token,
		isAuthenticated,
		// Helper methods
		hasToken: () => token || localStorage.getItem("accessToken"),
		getToken: () => token || localStorage.getItem("accessToken"),
	};
};
