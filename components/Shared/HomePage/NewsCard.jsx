import React from "react";
import Image from "next/image";
import Link from "next/link";
import Newscard from "@/public/Images/HomeFeed/Newscard.svg";
import NewsCardDummyImg from "@/public/Images/HomeFeed/NewsCardDummyImg.webp";
import { description, title } from "@/constants/AboutUs";

const NewsData = {
	title: "Google's next iPhone surprise may not be an app",
	description: "You can run from Gemini, but you can't hide",
};

const NewsCard = () => {
	return (
		<div className="bg-[var(--background-primary)] relative py-4 rounded-lg overflow-hidden">
			<Image
				src={Newscard}
				alt="Newscard"
				className="absolute top-4 left-4 w-20 h-10 object-cover"
			/>
			<Image
				src={NewsCardDummyImg}
				alt="Newscard"
				className="w-full h-auto object-cover"
			/>
			<h3 className="text-xl font-bold text-white m-4">{NewsData.title}</h3>
			<p className="text-gray-400 mb-4 mx-4">{NewsData.description}</p>
			<Link
				href="#"
				className="text-white mx-4 mb-4 decoration-none hover:decoration-underline"
			>
				Read more
			</Link>
		</div>
	);
};

export default NewsCard;
