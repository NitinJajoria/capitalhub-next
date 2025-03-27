"use client";

import Head from "next/head";
import HomeNew from "@/app/(website)/HomeNew/page";

export default function HomePage() {
	return (
		<>
			<Head>
				<title>Home | The Capital Hub</title>
				<meta name="description" content="The Capital Hub" />
			</Head>

			<HomeNew />
		</>
	);
}
