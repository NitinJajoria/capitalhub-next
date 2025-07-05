import { useState, useEffect } from "react";

/**
 * Custom hook to debounce a value
 * @param {any} value - The value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {any} - The debounced value
 */
export const useDebounce = (value, delay) => {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);

	return debouncedValue;
};

/**
 * Simplified custom hook for search functionality - mouse only
 * @param {Function} onUserSelect - Callback when user is selected
 * @param {boolean} isMobile - Whether component is in mobile mode
 * @returns {Object} - Search state and handlers
 */
export const useSearch = (onUserSelect, isMobile = false) => {
	const [searchQuery, setSearchQuery] = useState("");
	const [isSearchOpen, setIsSearchOpen] = useState(false);

	const handleInputChange = (e) => {
		const value = e.target.value;
		setSearchQuery(value);

		if (value.length >= 2) {
			setIsSearchOpen(true);
		} else {
			setIsSearchOpen(false);
		}
	};

	const handleUserSelect = (user) => {
		setSearchQuery("");
		setIsSearchOpen(false);
		onUserSelect(user);
	};

	const handleFocus = () => {
		if (searchQuery.length >= 2) {
			setIsSearchOpen(true);
		}
	};

	const handleBlur = () => {
		// Add a small delay to allow click events to fire
		setTimeout(() => {
			setIsSearchOpen(false);
		}, 200);
	};

	const closeSearch = () => {
		setIsSearchOpen(false);
	};

	return {
		searchQuery,
		isSearchOpen,
		handleInputChange,
		handleUserSelect,
		handleFocus,
		handleBlur,
		closeSearch,
	};
};
