"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function PollContent({ poll, pageTheme = "startup" }) {
	const [selectedOption, setSelectedOption] = useState(poll.userVote || null);
	const [pollData, setPollData] = useState(poll.options || []);
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	const handleVote = (optionId) => {
		if (selectedOption !== null) return; // Already voted

		setSelectedOption(optionId);

		// Update poll data with new vote
		setPollData((prev) =>
			prev.map((option) => ({
				...option,
				votes: option.id === optionId ? option.votes + 1 : option.votes,
			}))
		);
	};

	// Calculate total votes
	const totalVotes = pollData.reduce((sum, option) => sum + option.votes, 0);

	return (
		<div className="mb-4">
			<h3 className="text-lg font-semibold mb-3">{poll.question}</h3>

			<div className="space-y-3">
				{pollData.map((option) => {
					const percentage =
						totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
					const isSelected = selectedOption === option.id;

					return (
						<div key={option.id} className="relative">
							<motion.button
								className={`w-full text-left rounded-md overflow-hidden ${
									selectedOption !== null
										? "cursor-default"
										: "cursor-pointer hover:bg-muted/50"
								}`}
								onClick={() => handleVote(option.id)}
								disabled={selectedOption !== null}
								whileHover={selectedOption === null ? { scale: 1.01 } : {}}
								transition={{ duration: 0.2 }}
							>
								{/* Background progress bar */}
								{selectedOption !== null && (
									<motion.div
										className={`absolute z-10 top-0 left-0 h-full bg-${themeColor}-500/20 rounded-l-full rounded-r-md`}
										initial={{ width: 0 }}
										animate={{ width: `${percentage}%` }}
										transition={{ duration: 0.5, ease: "easeOut" }}
									/>
								)}

								{/* Option content */}
								<div className="relative -z-10 p-3 flex justify-between items-center bg-[#333333] rounded-full">
									<span
										className={
											isSelected ? `font-medium text-${themeColor}-500` : ""
										}
									>
										{option.text}
									</span>

									{selectedOption !== null && (
										<span className="font-medium">{percentage}%</span>
									)}
								</div>
							</motion.button>
						</div>
					);
				})}
			</div>

			{selectedOption !== null && (
				<p className="text-sm text-muted-foreground mt-2">
					{totalVotes} {totalVotes === 1 ? "vote" : "votes"}
				</p>
			)}
		</div>
	);
}
