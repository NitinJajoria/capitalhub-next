import { useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { useSearchUsersQuery } from "@/redux/api/userApi.js";
import { useDebounce, useSearch } from "@/hooks/useDebounce";
import { useCurrentSection } from "@/hooks/useCurrentSection";
import SearchResults from "@/components/Navbar/components/SearchResults.jsx";

/**
 * Reusable SearchBox component
 */
const SearchBox = ({
	className = "",
	placeholder = "Search users...",
	isMobile = false,
}) => {
	const searchRef = useRef(null);
	const router = useRouter();
	const { currentSection, highlightColor } = useCurrentSection();

	// Handle user selection and navigation
	const handleUserSelect = useCallback(
		(user) => {
			console.log("User selected:", user); // Debug log

			// Navigate to user profile
			if (user.userId) {
				const profileUrl = `/${currentSection}/profile/private/${user.userId}`;
				console.log("Navigating to:", profileUrl); // Debug log
				router.push(profileUrl);
			}

			// Blur the input on mobile
			if (isMobile && searchRef.current) {
				searchRef.current.blur();
			}
		},
		[router, currentSection, isMobile]
	);

	// Use custom search hook
	const {
		searchQuery,
		isSearchOpen,
		handleInputChange,
		handleUserSelect: onUserSelect,
		handleFocus,
		handleBlur,
		closeSearch,
	} = useSearch(handleUserSelect, isMobile);

	// Debounce search query
	const debouncedSearchQuery = useDebounce(searchQuery, 300);

	// RTK Query hook
	const {
		data: searchResults,
		isLoading,
		error,
	} = useSearchUsersQuery(
		{
			searchQuery: debouncedSearchQuery,
			page: 1,
			limit: 10,
		},
		{
			skip: !debouncedSearchQuery || debouncedSearchQuery.length < 2,
		}
	);

	const users = searchResults?.data || [];

	// Close search when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (searchRef.current && !searchRef.current.contains(event.target)) {
				closeSearch();
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [closeSearch]);

	return (
		<div className={`relative ${className}`} ref={searchRef}>
			<div className="relative">
				<Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
				<Input
					type="search"
					placeholder={placeholder}
					value={searchQuery}
					onChange={handleInputChange}
					onFocus={handleFocus}
					onBlur={handleBlur}
					className={`w-full pl-8 border-none bg-[#242427] text-white placeholder:text-white/60 focus:ring-2 focus:ring-${highlightColor}-500`}
					autoComplete="off"
				/>
				{isLoading && (
					<Loader2 className="absolute right-2.5 top-2.5 h-4 w-4 animate-spin text-white/60" />
				)}
			</div>

			<SearchResults
				isOpen={isSearchOpen}
				results={users}
				isLoading={isLoading}
				onUserSelect={onUserSelect}
				onClose={closeSearch}
				searchQuery={debouncedSearchQuery}
			/>
		</div>
	);
};

export default SearchBox;
