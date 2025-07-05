"use client";

import React from "react";
import { FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useCurrentUserData } from "@/hooks/useCurrentUserData.js";

const PostHeader = ({
	postType,
	setPostType,
	onClose,
	communityId,
	isInvestor,
}) => {
	const { fullName, profilePic, isAuthenticated } = useCurrentUserData();

	return (
		<div className="flex justify-between items-center">
			<div className="flex items-center gap-3">
				<Avatar className="h-12 w-12">
					<AvatarImage src={profilePic} alt={fullName} />
					<AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
				</Avatar>

				<div className="flex flex-col">
					<h2 className="text-lg font-semibold">{fullName}</h2>

					{!communityId && (
						<ToggleGroup
							type="single"
							value={postType}
							onValueChange={(value) => value && setPostType(value)}
						>
							<ToggleGroupItem
								value="public"
								className={`h-6 text-xs px-2 ${
									postType === "public"
										? isInvestor
											? "bg-lime-300 text-black"
											: "bg-orange-500 text-white"
										: "text-gray-500"
								}`}
							>
								Public
							</ToggleGroupItem>
							<ToggleGroupItem
								value="company"
								className={`h-6 text-xs px-2 ${
									postType === "company"
										? "bg-lime-300 text-black"
										: "text-gray-500"
								}`}
							>
								Company
							</ToggleGroupItem>
						</ToggleGroup>
					)}
				</div>
			</div>

			<Button
				variant="ghost"
				size="icon"
				onClick={onClose}
				className="cursor-pointer hover:scale-110 hover:text-red-500"
			>
				<FiX className="h-5 w-5" />
			</Button>
		</div>
	);
};

export default PostHeader;
