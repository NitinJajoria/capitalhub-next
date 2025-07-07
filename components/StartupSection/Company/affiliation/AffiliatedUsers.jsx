import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MdOutlineExpandLess, MdOutlineExpandMore } from "react-icons/md";
import { useCurrentSection } from "@/hooks/useCurrentSection";
const DefaultAvatar =
	"https://res.cloudinary.com/drjt9guif/image/upload/v1723448166/TheCapitalHub/startUps/logos/viprylq9wb7e4qx6u8dt.webp";

import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";

// RTK Query hooks
import { useGetAllUsersWithThisStartupQuery } from "@/redux/api/startupApi.js";

export default function AffiliatedUsers({ onUserClick }) {
	const { startupId } = useCurrentUserData();
	const { highlightColor } = useCurrentSection();
	const [showUsers, setShowUsers] = useState(false);

	const {
		data: affiliationUsersData,
		isLoading: isLoadingUsers,
		isError: isUsersError,
		refetch: refetchUsers,
	} = useGetAllUsersWithThisStartupQuery(startupId, {
		skip: !startupId,
	});

	const affiliatedUsers = affiliationUsersData?.data || [];

	const handleUserClick = (user) => {
		if (onUserClick) {
			onUserClick(user);
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			className="mb-6"
		>
			<div
				className={`flex justify-between items-center bg-${highlightColor}-500 p-4 rounded-lg text-white cursor-pointer`}
				onClick={() => setShowUsers(!showUsers)}
			>
				<h3 className="font-medium text-lg">Affiliated Users</h3>
				<span>
					{showUsers ? (
						<MdOutlineExpandLess size={24} />
					) : (
						<MdOutlineExpandMore size={24} />
					)}
				</span>
			</div>

			{showUsers && (
				<motion.div
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "auto" }}
					className="mt-4"
				>
					<Card className="p-4 bg-[var(--background-primary)] border-none">
						{affiliatedUsers.length === 0 ? (
							<div className="text-center py-6 text-gray-500">
								<p>No users are currently affiliated with this company</p>
							</div>
						) : (
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
								{affiliatedUsers.map((user) => (
									<div
										key={user._id}
										className="flex items-center p-3 rounded-lg bg-[var(--background-tertiary)] dark:hover:bg-[var(--background-secondary)] cursor-pointer transition-colors"
										onClick={() => handleUserClick(user)}
									>
										<Avatar
											className={`h-12 w-12 border-2 border-${highlightColor}-500`}
										>
											<AvatarImage
												src={user.profilePicture || DefaultAvatar}
												alt={`${user.firstName}'s avatar`}
												className="h-full w-full object-cover"
											/>
											<AvatarFallback>
												{user.firstName?.charAt(0)}
												{user.lastName?.charAt(0)}
											</AvatarFallback>
										</Avatar>
										<div className="ml-3">
											<p className="font-medium text-base">
												{user.firstName} {user.lastName}
											</p>
											{user.email && (
												<p className="text-sm text-gray-500 dark:text-gray-400">
													{user.email}
												</p>
											)}
										</div>
									</div>
								))}
							</div>
						)}
					</Card>
				</motion.div>
			)}
		</motion.div>
	);
}
