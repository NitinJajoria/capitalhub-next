// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Link, Users, BarChart3, UserRound, UsersRound } from "lucide-react";
// import CustomButton from "@/components/Shared/CustomButton";

// export default function WhyChooseUsSection() {
// 	const ref = useRef(null);
// 	const isInView = useInView(ref, { once: true, amount: 0.2 });

// 	const features = [
// 		{
// 			title: "Networking",
// 			description:
// 				"Networking involves connecting with others to build relationships, exchange information, and create opportunities in personal, academic, or professional contexts. Effective networking can lead to job opportunities, collaborations, mentorships, and business growth.",
// 			icon: Users,
// 			color: "orange",
// 		},
// 		{
// 			title: "One Link",
// 			description:
// 				"AngelList is a well-known platform that connects startups with angel investors. It provides resources, investment opportunities, and a community for both investors and entrepreneurs.",
// 			icon: Link,
// 			color: "orange",
// 		},
// 		{
// 			title: "IRM",
// 			description:
// 				"Investor Relationship Management (IRM) refers to the strategic process of managing and nurturing relationships between a company and its investors. Effective IRM helps build investor confidence, improves communication, and ensures the alignment of investor expectations with the company's goals and performance.",
// 			icon: UserRound,
// 			color: "orange",
// 		},
// 		{
// 			title: "Angel Investor",
// 			description:
// 				"An angel investor is an individual who provides financial backing for small startups or entrepreneurs, typically in exchange for ownership equity in the company. Angel investors can also offer valuable expertise, mentorship, and connections.",
// 			icon: UsersRound,
// 			color: "orange",
// 		},
// 		{
// 			title: "TRM",
// 			description:
// 				"Team Relationship Management (TRM) is a concept or practice within organizations that focuses on developing, nurturing, and managing the relationships within teams to enhance collaboration, communication, and overall team performance. Here are some key aspects of Team Relationship Management.",
// 			icon: Users,
// 			color: "orange",
// 		},
// 		{
// 			title: "CRM",
// 			description:
// 				"Customer Relationship Management (CRM) is a strategy and technology used by businesses to manage interactions with customers and potential customers. The goal is to improve customer service, enhance customer satisfaction, and drive sales growth.",
// 			icon: BarChart3,
// 			color: "orange",
// 		},
// 	];

// 	return (
// 		<section
// 			data-scroll-section
// 			className="py-20 px-6 lg:px-20 relative overflow-hidden"
// 			ref={ref}
// 		>
// 			<div className="relative z-10">
// 				<div className="max-w-6xl mx-auto">
// 					<motion.div
// 						className="text-center mb-16"
// 						initial={{ opacity: 0, y: 20 }}
// 						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
// 						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
// 						data-scroll
// 						data-scroll-speed="0.1"
// 					>
// 						<h2 className="text-3xl md:text-4xl font-bold mb-4">
// 							Why Choose Capital HUB?
// 						</h2>
// 						<p className="text-gray-400 max-w-3xl mx-auto">
// 							We've built a platform that empowers startups to connect, engage,
// 							and close funding — all from a single place.
// 						</p>
// 						<p className="text-gray-500 mt-2">Our Key Features</p>
// 					</motion.div>

// 					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
// 						{features.map((feature, index) => (
// 							<motion.div
// 								key={index}
// 								className="flex gap-6"
// 								initial={{ opacity: 0, y: 20 }}
// 								animate={
// 									isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
// 								}
// 								transition={{ duration: 0.5, delay: index * 0.1 }}
// 								data-scroll
// 								data-scroll-speed={0.05 * ((index % 3) + 1)}
// 							>
// 								<div className={`mt-1 text-orange-500`}>
// 									<feature.icon className="w-6 h-6" />
// 								</div>
// 								<div>
// 									<h3 className="text-xl font-bold mb-2">{feature.title}</h3>
// 									<p className="text-gray-400 text-sm mb-4">
// 										{feature.description}
// 									</p>
// 									<Button
// 										variant="outline"
// 										size="sm"
// 										className="bg-transparent border-orange-900/30 hover:bg-orange-900/20 text-orange-500"
// 									>
// 										Learn More
// 									</Button>
// 								</div>
// 							</motion.div>
// 						))}
// 					</div>

// 					<motion.div
// 						className="flex justify-center mt-12"
// 						initial={{ opacity: 0, y: 20 }}
// 						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
// 						transition={{ duration: 0.5, delay: 0.6 }}
// 					>
// 						<CustomButton label="Get Started" background="bg-black/50" />
// 					</motion.div>
// 				</div>
// 			</div>
// 		</section>
// 	);
// }

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link, Users, BarChart3, UserRound, UsersRound } from "lucide-react";
import CustomButton from "@/components/Shared/CustomButton";

export default function WhyChooseUsSection() {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.2 });

	const features = [
		{
			title: "Networking",
			description:
				"Networking involves connecting with others to build relationships, exchange information, and create opportunities in personal, academic, or professional contexts. Effective networking can lead to job opportunities, collaborations, mentorships, and business growth.",
			icon: Users,
			color: "orange",
		},
		{
			title: "One Link",
			description:
				"AngelList is a well-known platform that connects startups with angel investors. It provides resources, investment opportunities, and a community for both investors and entrepreneurs.",
			icon: Link,
			color: "orange",
		},
		{
			title: "IRM",
			description:
				"Investor Relationship Management (IRM) refers to the strategic process of managing and nurturing relationships between a company and its investors. Effective IRM helps build investor confidence, improves communication, and ensures the alignment of investor expectations with the company's goals and performance.",
			icon: UserRound,
			color: "orange",
		},
		{
			title: "Angel Investor",
			description:
				"An angel investor is an individual who provides financial backing for small startups or entrepreneurs, typically in exchange for ownership equity in the company. Angel investors can also offer valuable expertise, mentorship, and connections.",
			icon: UsersRound,
			color: "orange",
		},
		{
			title: "TRM",
			description:
				"Team Relationship Management (TRM) is a concept or practice within organizations that focuses on developing, nurturing, and managing the relationships within teams to enhance collaboration, communication, and overall team performance. Here are some key aspects of Team Relationship Management.",
			icon: Users,
			color: "orange",
		},
		{
			title: "CRM",
			description:
				"Customer Relationship Management (CRM) is a strategy and technology used by businesses to manage interactions with customers and potential customers. The goal is to improve customer service, enhance customer satisfaction, and drive sales growth.",
			icon: BarChart3,
			color: "orange",
		},
	];

	return (
		<section className="py-20 px-6 lg:px-20 relative overflow-hidden" ref={ref}>
			<div className="relative z-10">
				<div className="max-w-6xl mx-auto">
					{/* animate={
                isInView 
                    ? { opacity: 1, y: index % 2 === 0 ? '-50%' : 0 } 
                    : { opacity: 0, y: 20 }
            } */}
					<motion.div
						className="text-center mb-16"
						initial={{ opacity: 0, y: 20 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
						transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
					>
						<h2 className="text-3xl md:text-4xl font-bold mb-4">
							Why Choose Capital HUB?
						</h2>
						<p className="text-gray-400 max-w-3xl mx-auto">
							We've built a platform that empowers startups to connect, engage,
							and close funding — all from a single place.
						</p>
						<p className="text-gray-500 mt-2">Our Key Features</p>
					</motion.div>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{features.map((feature, index) => (
							<motion.div
								key={index}
								className={`flex gap-6 ${
									index % 2 === 0 ? "translate-y-[-25%]" : "translate-y-[25%]"
								}`}
								initial={{ opacity: 0, y: 20 }}
								animate={
									isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
								}
								transition={{ duration: 0.5, delay: index * 0.1 }}
							>
								<div className={`mt-1 text-orange-500`}>
									<feature.icon className="w-6 h-6" />
								</div>
								<div>
									<h3 className="text-xl font-bold mb-2">{feature.title}</h3>
									<p className="text-gray-400 text-sm mb-4">
										{feature.description}
									</p>
									<Button
										variant="outline"
										size="sm"
										className="bg-transparent border-orange-900/30 hover:bg-orange-900/20 text-orange-500 cursor-pointer"
									>
										Learn More
									</Button>
								</div>
							</motion.div>
						))}
					</div>

					<motion.div
						className="flex justify-center mt-12"
						initial={{ opacity: 0, y: 20 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
						transition={{ duration: 0.5, delay: 0.6 }}
					>
						<CustomButton label="Get Started" background="bg-black/50" />
					</motion.div>
				</div>
			</div>
		</section>
	);
}
