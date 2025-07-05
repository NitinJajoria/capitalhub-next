// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function PollContent({ poll, pageTheme = "startup" }) {
// 	const [selectedOption, setSelectedOption] = useState(poll.userVote || null);
// 	const [pollData, setPollData] = useState(poll || []);
// 	const themeColor = pageTheme === "startup" ? "orange" : "lime";

// 	const handleVote = (optionId) => {
// 		if (selectedOption !== null) return; // Already voted

// 		setSelectedOption(optionId);

// 		// Update poll data with new vote
// 		setPollData((prev) =>
// 			prev.map((option) => ({
// 				...option,
// 				numberOfVotes:
// 					option._id === optionId
// 						? option.numberOfVotes + 1
// 						: option.numberOfVotes,
// 			}))
// 		);
// 	};

// 	// Calculate total votes
// 	const totalVotes = pollData.reduce(
// 		(sum, option) => sum + option.numberOfVotes,
// 		0
// 	);

// 	return (
// 		<div className="mb-4">
// 			<h3 className="text-lg font-semibold mb-3">{poll.question}</h3>

// 			<div className="space-y-3">
// 				{pollData.map((option) => {
// 					const percentage =
// 						totalVotes > 0
// 							? Math.round((option.numberOfVotes / totalVotes) * 100)
// 							: 0;
// 					const isSelected = selectedOption === option._id;

// 					return (
// 						<div key={option._id} className="relative">
// 							<motion.button
// 								className={`w-full text-left rounded-md overflow-hidden ${
// 									selectedOption !== null
// 										? "cursor-default"
// 										: "cursor-pointer hover:bg-muted/50"
// 								}`}
// 								onClick={() => handleVote(option._id)}
// 								disabled={selectedOption !== null}
// 								whileHover={selectedOption === null ? { scale: 1.01 } : {}}
// 								transition={{ duration: 0.2 }}
// 							>
// 								{/* Background progress bar */}
// 								{selectedOption !== null && (
// 									<motion.div
// 										className={`absolute z-10 top-0 left-0 h-full bg-${themeColor}-500/20 rounded-l-full rounded-r-md`}
// 										initial={{ width: 0 }}
// 										animate={{ width: `${percentage}%` }}
// 										transition={{ duration: 0.5, ease: "easeOut" }}
// 									/>
// 								)}

// 								{/* Option content */}
// 								<div className="relative p-3 flex justify-between items-center bg-[#333333] rounded-full">
// 									<span
// 										className={
// 											option.hasVoted
// 												? `font-medium text-${themeColor}-500`
// 												: ""
// 										}
// 									>
// 										{option.option}
// 									</span>

// 									{selectedOption !== null && (
// 										<span className="font-medium">{percentage}%</span>
// 									)}
// 								</div>
// 							</motion.button>
// 						</div>
// 					);
// 				})}
// 			</div>

// 			{selectedOption !== null && (
// 				<p className="text-sm text-muted-foreground mt-2">
// 					{totalVotes} {totalVotes === 1 ? "vote" : "votes"}
// 				</p>
// 			)}
// 		</div>
// 	);
// }

"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useVoteMutation } from "@/redux/api/postApi.js";
import { toast } from "react-hot-toast";
import { useSelector } from "react-redux"; // Assuming you're using Redux for user state

export default function PollContent({ postId, poll, pageTheme = "startup" }) {
	const [selectedOption, setSelectedOption] = useState(poll.userVote || null);
	const [pollData, setPollData] = useState(poll || []);
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	// Get user from Redux state (adjust path according to your auth state structure)
	const user = useSelector((state) => state.auth?.user);

	// RTK Query mutation hook
	const [vote, { isLoading: isVoting, error: voteError }] = useVoteMutation();

	// Update poll data when poll prop changes
	useEffect(() => {
		setPollData(poll || []);
		setSelectedOption(poll.userVote || null);
	}, [poll]);

	const handleVote = async (optionId) => {
		if (!user) {
			// Handle case where user is not logged in
			console.error("User must be logged in to vote");
			toast.error("You must be logged in to vote.");
			return;
		}

		if (isVoting) return; // Prevent multiple clicks while voting

		try {
			// Make API call using RTK Query mutation
			const result = await vote({
				postId: postId,
				optionId: optionId,
			}).unwrap();

			if (result.status) {
				// Update local state with the response data
				setPollData(result.data.pollOptions);
				toast.success(result.message);

				// Update selected option based on user's current votes
				const userVotes = result.data.myVotes;
				setSelectedOption(userVotes.length > 0 ? userVotes[0] : null);
			} else {
				console.error("Vote failed:", result.message);
				toast.error("Vote failed. Please try again.");
			}
		} catch (error) {
			console.error("Error voting:", error);
			toast.error("Failed to vote. Please try again.");
		}
	};

	// Calculate total votes
	const totalVotes = pollData.reduce(
		(sum, option) => sum + option.numberOfVotes,
		0
	);

	return (
		<div className="mb-4">
			<h3 className="text-lg font-semibold mb-3">{poll.question}</h3>

			{voteError && (
				<div className="text-red-500 text-sm mb-2">
					Error voting: {voteError.data?.message || "Something went wrong"}
				</div>
			)}

			<div className="space-y-3">
				{pollData.map((option) => {
					const percentage =
						totalVotes > 0
							? Math.round((option.numberOfVotes / totalVotes) * 100)
							: 0;
					const isSelected = selectedOption === option._id;
					const hasVoted = option.hasVoted; // From backend response

					return (
						<div key={option._id} className="relative">
							<motion.button
								className={`w-full text-left rounded-md overflow-hidden ${
									isVoting
										? "cursor-wait opacity-70"
										: "cursor-pointer hover:bg-muted/50"
								}`}
								onClick={() => handleVote(option._id)}
								disabled={isVoting}
								whileHover={!isVoting ? { scale: 1.01 } : {}}
								transition={{ duration: 0.2 }}
							>
								{/* Background progress bar */}
								{totalVotes > 0 && (
									<motion.div
										className={`absolute z-10 top-0 left-0 h-full bg-${themeColor}-500/20 rounded-l-full rounded-r-md`}
										initial={{ width: 0 }}
										animate={{ width: `${percentage}%` }}
										transition={{ duration: 0.5, ease: "easeOut" }}
									/>
								)}

								{/* Option content */}
								<div className="relative p-3 flex justify-between items-center bg-[#333333] rounded-full">
									<span
										className={
											hasVoted ? `font-medium text-${themeColor}-500` : ""
										}
									>
										{option.option}
										{isVoting && isSelected && (
											<span className="ml-2 text-xs">Voting...</span>
										)}
									</span>

									{totalVotes > 0 && (
										<span className="font-medium">{percentage}%</span>
									)}
								</div>
							</motion.button>
						</div>
					);
				})}
			</div>

			{totalVotes > 0 && (
				<p className="text-sm text-muted-foreground mt-2">
					{totalVotes} {totalVotes === 1 ? "vote" : "votes"}
				</p>
			)}
		</div>
	);
}
