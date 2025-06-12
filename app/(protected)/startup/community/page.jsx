"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CommunityIndexPage() {
	const router = useRouter();

	useEffect(() => {
		router.push("/community/my-communities");
	}, [router]);

	return null;
}
