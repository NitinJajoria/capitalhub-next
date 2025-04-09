"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

const features = [
	{
		title: "Angel Investor",
		description:
			"Discover the perfect angel investors aligned with your preferences through our advanced filtering system, as finding the right investor is crucial for your startup's success.",
		icon: "/Images/Group 1 (1).svg",
		color: "from-indigo-950 to-indigo-900",
	},
	{
		title: "Networking",
		description:
			"Discover the perfect angel investors aligned with your preferences through our advanced filtering system, as finding the right investor is crucial for your startup's success.",
		icon: "/Images/Group 2 (1).svg",
		color: "from-emerald-800 to-emerald-700",
	},
	{
		title: "One Link",
		description:
			"Discover the perfect angel investors aligned with your preferences through our advanced filtering system, as finding the right investor is crucial for your startup's success.",
		icon: "/Images/Group 2 (2).svg",
		color: "from-teal-800 to-teal-700",
	},
	{
		title: "Team Management",
		description:
			"Optimize team collaboration and productivity by adding members, creating a vision board, and assigning tasks, all within an efficient and cohesive environment for seamless teamwork.",
		icon: "/Images/Group 3.svg",
		color: "from-blue-800 to-blue-700",
	},
	{
		title: "Client Management (CRM)",
		description:
			"Simplify client interactions with comprehensive management tools, including payment and workflow tracking, invoice creation, and easy payment processing for a seamless client experience.",
		icon: "/Images/Group 4.svg",
		color: "from-purple-800 to-purple-700",
	},
	{
		title: "Investor Management (IRM)",
		description:
			"Cultivate and nurture investor relationships with our platform's dedicated tools, segmenting and engaging with potential investors while effortlessly sharing your startup's details in just one click.",
		icon: "/Images/Group 5.svg",
		color: "from-rose-800 to-rose-700",
	},
];

export default function WhyChooseUs() {
	const [slidesPerView, setSlidesPerView] = useState(3);

	// Responsive slides per view
	useEffect(() => {
		const handleResize = () => {
			setSlidesPerView(
				window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3
			);
		};

		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	return (
		<div className="w-full bg-black py-16 px-4 md:px-8 lg:px-16">
			<div className="max-w-7xl mx-auto">
				<h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold text-center mb-12">
					WHY CHOOSE US
				</h1>

				<Carousel
					opts={{
						align: "start",
						loop: true,
					}}
					plugins={[
						Autoplay({
							delay: 4000,
							stopOnInteraction: false,
						}),
					]}
					className="w-full"
				>
					<CarouselContent className="-ml-4">
						{features.map((feature, index) => (
							<CarouselItem
								key={index}
								className={`
                                    pl-4 
                                    ${
																			slidesPerView === 1
																				? "basis-full"
																				: slidesPerView === 2
																				? "md:basis-1/2"
																				: "md:basis-1/3"
																		}
                                `}
							>
								<Card
									className={`
                                        h-full 
                                        bg-gradient-to-br 
                                        ${feature.color} 
                                        border-none 
                                        shadow-xl 
                                        overflow-hidden
                                    `}
								>
									<CardContent className="p-6 flex flex-col items-center">
										<div className="w-20 h-20 mb-4 flex items-center justify-center">
											<Image
												src={feature.icon}
												alt={feature.title}
												width={80}
												height={80}
												className="w-full h-full object-contain"
											/>
										</div>
										<h2 className="text-xl font-semibold text-white mb-3">
											{feature.title}
										</h2>
										<p className="text-white/80 text-center text-sm">
											{feature.description}
										</p>
									</CardContent>
									<CardFooter className="p-4 pt-0 flex justify-center">
										<Button
											variant="ghost"
											className="text-white hover:text-white/80 hover:bg-white/10"
										>
											Know More <ArrowRight className="ml-2 h-4 w-4" />
										</Button>
									</CardFooter>
								</Card>
							</CarouselItem>
						))}
					</CarouselContent>
					<div className="flex justify-center mt-8 gap-4">
						<CarouselPrevious className="static translate-y-0 border-none bg-white/10 text-white hover:bg-white/20" />
						<CarouselNext className="static translate-y-0 border-none bg-white/10 text-white hover:bg-white/20" />
					</div>
				</Carousel>
			</div>
		</div>
	);
}
