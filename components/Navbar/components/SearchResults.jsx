import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, User as UserIcon, Loader2 } from "lucide-react";
import User from "@/Public/Images/avatars/Avatar1.jpg";

/**
 * Individual search result item component
 */
const SearchResultItem = ({ user, index, onUserSelect }) => {
	const handleClick = (e) => {
		e.preventDefault();
		e.stopPropagation();
		console.log("SearchResultItem clicked:", user); // Debug log
		onUserSelect(user);
	};

	return (
		<motion.div
			key={user._id}
			initial={{ opacity: 0, x: -20 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ delay: index * 0.05 }}
			className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-white/10"
			onClick={handleClick}
			onMouseDown={(e) => e.preventDefault()} // Prevent blur on click
		>
			<Avatar className="h-8 w-8">
				<AvatarImage src={user.profilePicture || User.src} />
				<AvatarFallback className="bg-blue-600 text-white">
					{user.firstName?.[0]?.toUpperCase() || "U"}
				</AvatarFallback>
			</Avatar>
			<div className="flex-1 min-w-0">
				<div className="flex items-center gap-2">
					<p className="text-white font-medium truncate">
						{user.firstName} {user.lastName}
					</p>
					{user.userName && (
						<span className="text-white/60 text-sm">@{user.userName}</span>
					)}
				</div>
				{user.designation && (
					<p className="text-white/60 text-sm truncate">{user.designation}</p>
				)}
			</div>
			<UserIcon className="h-4 w-4 text-white/40" />
		</motion.div>
	);
};

/**
 * Loading state component
 */
const LoadingState = () => (
	<div className="flex items-center justify-center p-4">
		<Loader2 className="h-5 w-5 animate-spin text-white/60" />
		<span className="ml-2 text-white/60">Searching...</span>
	</div>
);

/**
 * Empty state component
 */
const EmptyState = ({ searchQuery }) => (
	<div className="flex items-center justify-center p-4">
		<div className="text-center">
			<Search className="h-8 w-8 text-white/40 mx-auto mb-2" />
			<p className="text-white/60">No users found for "{searchQuery}"</p>
		</div>
	</div>
);

/**
 * Main search results dropdown component
 */
const SearchResults = ({
	isOpen,
	results,
	isLoading,
	onUserSelect,
	onClose,
	searchQuery,
}) => {
	if (!isOpen) return null;

	return (
		<motion.div
			initial={{ opacity: 0, y: -10 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -10 }}
			transition={{ duration: 0.2 }}
			className="absolute top-full left-0 right-0 mt-2 bg-[#242427] rounded-lg shadow-xl border border-white/10 max-h-96 overflow-y-auto z-50"
		>
			{isLoading ? (
				<LoadingState />
			) : results.length > 0 ? (
				<div className="py-2">
					{results.map((user, index) => (
						<SearchResultItem
							key={user.userId}
							user={user}
							index={index}
							onUserSelect={onUserSelect}
						/>
					))}
				</div>
			) : searchQuery ? (
				<EmptyState searchQuery={searchQuery} />
			) : null}
		</motion.div>
	);
};

export default SearchResults;
