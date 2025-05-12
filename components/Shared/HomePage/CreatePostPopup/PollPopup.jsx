"use client";

import React, { useState } from "react";
import { FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

/**
 * Poll creation popup component
 */
const PollPopup = ({ onSave, initialOptions = ["", ""], onClose }) => {
	const [pollOptions, setPollOptions] = useState(initialOptions);
	const [allowMultipleAnswers, setAllowMultipleAnswers] = useState(true);

	const handleAddOption = () => {
		if (pollOptions.length < 4) {
			setPollOptions([...pollOptions, ""]);
		}
	};

	const handleRemoveOption = (index) => {
		const newOptions = pollOptions.filter((_, i) => i !== index);
		setPollOptions(newOptions);
	};

	const handleOptionChange = (index, value) => {
		const newOptions = [...pollOptions];
		newOptions[index] = value;
		setPollOptions(newOptions);
	};

	const handleSave = () => {
		const validOptions = pollOptions.filter((opt) => opt.trim() !== "");
		if (validOptions.length >= 2) {
			onSave(validOptions, allowMultipleAnswers);
			onClose();
		} else {
			// Use toast for error notification
			alert("Please add at least 2 valid options");
		}
	};

	return (
		<Dialog open={true} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Create Poll</DialogTitle>
				</DialogHeader>
				<div className="space-y-4 py-4">
					{pollOptions.map((option, index) => (
						<div key={index} className="flex items-center space-x-2">
							<input
								type="text"
								value={option}
								onChange={(e) => handleOptionChange(index, e.target.value)}
								placeholder={`Option ${index + 1}`}
								maxLength={100}
								className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
							/>
							{pollOptions.length > 2 && (
								<Button
									variant="ghost"
									size="sm"
									onClick={() => handleRemoveOption(index)}
									className="h-8 w-8 p-0"
								>
									<FiX />
								</Button>
							)}
						</div>
					))}

					<div className="flex items-center space-x-2">
						<Checkbox
							id="allowMultiple"
							checked={allowMultipleAnswers}
							onCheckedChange={setAllowMultipleAnswers}
						/>
						<Label htmlFor="allowMultiple">Allow multiple answers</Label>
					</div>

					<div className="flex justify-between">
						{pollOptions.length < 4 && (
							<Button variant="outline" onClick={handleAddOption}>
								Add Option
							</Button>
						)}
						<Button onClick={handleSave}>Save Poll</Button>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};

export default PollPopup;
