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
		<div className="w-fit border border-white/20 rounded-lg px-4 py-2 flex items-center bg-[#333333] cursor-pointer">
			<Checkbox
				id="linkedin"
				checked={checked}
				onCheckedChange={onChange}
				className="mr-2"
			/>
			<Label htmlFor="linkedin" className="flex items-center cursor-pointer">
				<FaLinkedin className="w-4 h-4 text-[#0A66C2]" />
				Share on LinkedIn
			</Label>
		</div>
	);
};

export default LinkedInShare;
