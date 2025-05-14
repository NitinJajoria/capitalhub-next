"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, Search } from "lucide-react";

export default function Step4Makers({ formData, updateFormData }) {
	const [searchInput, setSearchInput] = useState("");
	const [searchResults, setSearchResults] = useState([]);
	const [searchLoading, setSearchLoading] = useState(false);

	// Search for makers
	const searchMakers = async (query) => {
		if (!query.trim()) {
			setSearchResults([]);
			return;
		}

		try {
			setSearchLoading(true);

			// This would be replaced with your actual API call
			// Simulating API call with timeout
			setTimeout(() => {
				const mockResults = [
					{
						_id: "user1",
						firstName: "John",
						lastName: "Doe",
						userName: "johndoe",
						profilePicture: "https://via.placeholder.com/40",
					},
					{
						_id: "user2",
						firstName: "Jane",
						lastName: "Smith",
						userName: "janesmith",
						profilePicture: "https://via.placeholder.com/40",
					},
					{
						_id: "user3",
						firstName: "Nitin",
						lastName: "Kumar",
						userName: "nitinkumar",
						profilePicture: "https://via.placeholder.com/40",
					},
				].filter(
					(user) =>
						user.firstName.toLowerCase().includes(query.toLowerCase()) ||
						user.lastName.toLowerCase().includes(query.toLowerCase()) ||
						user.userName.toLowerCase().includes(query.toLowerCase())
				);

				setSearchResults(mockResults);
				setSearchLoading(false);
			}, 500);
		} catch (error) {
			console.error("Error getting search results:", error);
			setSearchResults([]);
			setSearchLoading(false);
		}
	};

	const handleSearchInputChange = (e) => {
		setSearchInput(e.target.value);
	};

	useEffect(() => {
		const delayDebounceFn = setTimeout(() => {
			searchMakers(searchInput);
		}, 300);

		return () => clearTimeout(delayDebounceFn);
	}, [searchInput]);

	// Maker functions
	const addMaker = (user) => {
		if (formData.makers.find((maker) => maker._id === user._id)) return;

		updateFormData({
			makers: [...formData.makers, user],
		});
		setSearchInput("");
	};

	const removeMaker = (userId) => {
		updateFormData({
			makers: formData.makers.filter((maker) => maker._id !== userId),
		});
	};

	return (
		<div className="space-y-6">
			<h3 className="text-xl font-bold">Makers</h3>
			<p className="text-gray-400">
				Add people who worked on this product. They must be CapitalHub users.
			</p>

			<div className="space-y-4">
				<div className="relative">
					<div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
						<Search className="h-4 w-4 text-gray-400" />
					</div>
					<Input
						value={searchInput}
						onChange={handleSearchInputChange}
						placeholder="Search for CapitalHub users"
						className="bg-gray-800 border-gray-700 pl-10"
					/>

					{searchInput.trim() !== "" && (
						<div className="absolute z-10 mt-1 w-full bg-gray-800 border border-gray-700 rounded-md shadow-lg">
							{searchLoading ? (
								<div className="p-4 text-center">
									<div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]" />
								</div>
							) : searchResults.length > 0 ? (
								<div className="max-h-60 overflow-auto py-1">
									{searchResults.map((user) => (
										<div
											key={user._id}
											className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 cursor-pointer"
											onClick={() => addMaker(user)}
										>
											<Avatar className="h-8 w-8">
												<AvatarImage
													src={user.profilePicture || "/placeholder.svg"}
													alt={`${user.firstName} ${user.lastName}`}
												/>
												<AvatarFallback>
													{user.firstName.charAt(0)}
													{user.lastName.charAt(0)}
												</AvatarFallback>
											</Avatar>
											<div>
												<div className="font-medium">
													{user.firstName} {user.lastName}
												</div>
												<div className="text-xs text-gray-400">
													@{user.userName}
												</div>
											</div>
										</div>
									))}
								</div>
							) : (
								<div className="p-4 text-center text-gray-400">
									No users found
								</div>
							)}
						</div>
					)}
				</div>

				<div className="space-y-2">
					<Label>Selected Makers</Label>
					{formData.makers.length === 0 ? (
						<div className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center text-gray-400">
							No makers added yet
						</div>
					) : (
						<div className="space-y-2">
							{formData.makers.map((maker) => (
								<div
									key={maker._id}
									className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded-lg p-3"
								>
									<div className="flex items-center gap-3">
										<Avatar className="h-10 w-10">
											<AvatarImage
												src={maker.profilePicture || "/placeholder.svg"}
												alt={`${maker.firstName} ${maker.lastName}`}
											/>
											<AvatarFallback>
												{maker.firstName.charAt(0)}
												{maker.lastName.charAt(0)}
											</AvatarFallback>
										</Avatar>
										<div>
											<div className="font-medium">
												{maker.firstName} {maker.lastName}
											</div>
											<div className="text-sm text-gray-400">
												@{maker.userName}
											</div>
										</div>
									</div>
									<Button
										variant="ghost"
										size="icon"
										onClick={() => removeMaker(maker._id)}
										className="h-8 w-8 rounded-full hover:bg-gray-700"
									>
										<X className="h-4 w-4" />
										<span className="sr-only">Remove</span>
									</Button>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
