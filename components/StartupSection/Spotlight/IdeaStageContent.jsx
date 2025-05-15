"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import PrizeSection from "@/components/StartupSection/Spotlight/PrizeSection.jsx";

export default function IdeaStageContent() {
	return (
		<>
			{/* Prize Section */}
			<PrizeSection />
		</>
	);
}
