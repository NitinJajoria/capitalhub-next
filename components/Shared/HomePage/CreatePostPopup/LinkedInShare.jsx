"use client";

import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

/**
 * Component for LinkedIn sharing option
 */
const LinkedInShare = ({ checked, onChange }) => {
	return (
		<div className="w-full px-4 py-2 border-b flex items-center">
			<Checkbox
				id="linkedin"
				checked={checked}
				onCheckedChange={onChange}
				className="mr-2"
			/>
			<Label htmlFor="linkedin" className="flex items-center cursor-pointer">
				<FaLinkedin className="mr-2 text-[#0A66C2]" />
				Share on LinkedIn
			</Label>
		</div>
	);
};

export default LinkedInShare;
