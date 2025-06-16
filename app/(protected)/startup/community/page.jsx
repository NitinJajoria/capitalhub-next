"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

export default function CommunityIndexPage() {
	const router = useRouter();
	const { currentSection, highlightColor } = useCurrentSection();

	useEffect(() => {
		router.push(`/${currentSection}/community/my-communities`);
	}, [router, currentSection]);

	return null;
}
