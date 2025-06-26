// store/user/userHelpers.js
export const getLocalStorageData = (key, defaultValue = null) => {
	if (typeof window !== "undefined") {
		try {
			const data = localStorage.getItem(key);
			return data ? JSON.parse(data) : defaultValue;
		} catch (error) {
			console.warn(`Failed to parse ${key} from localStorage`, error);
			return defaultValue;
		}
	}
	return defaultValue;
};

export const updateLocalStorageAccounts = (type, user) => {
	const storageKey =
		type === "investor" ? "InvestorAccounts" : "StartupAccounts";
	const accounts = JSON.parse(localStorage.getItem(storageKey)) || [];
	const updated = accounts.map((account) => {
		if (account?.user?._id === user._id) {
			account.user = user;
		}
		return account;
	});
	localStorage.setItem(storageKey, JSON.stringify(updated));
};
