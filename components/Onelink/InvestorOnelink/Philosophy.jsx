"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";
import profilePic from "@/public/Images/avatars/Avatar1.jpg";

const philosophyQuestions = [
	{
		id: 1,
		question: "What is the importance of Management?",
		answer:
			"Management is crucial for any successful business. Strong leadership drives vision, execution, and team building. I look for founders who can adapt, learn quickly, and build scalable organizations.",
	},
	{
		id: 2,
		question:
			"What role do you play as an Investor? Are you more passive or active?",
		answer:
			"I take an active approach to investing. Beyond capital, I provide strategic guidance, network access, and hands-on support in areas like product development, market expansion, and team building.",
	},
	{
		id: 3,
		question: "How much does Founder's alma mater matter?",
		answer:
			"While educational background can be an indicator of capability, I focus more on the founder's execution ability, market understanding, and passion for solving real problems.",
	},
	{
		id: 4,
		question: "How crucial is risk management in investments?",
		answer:
			"Risk management is fundamental to successful investing. I diversify across sectors, stages, and geographies while conducting thorough due diligence on each opportunity.",
	},
	{
		id: 5,
		question: "What factors guide your decisions on selling investments?",
		answer:
			"Exit decisions are based on multiple factors: market conditions, company performance, strategic opportunities, and portfolio balance. I aim for optimal returns while supporting long-term value creation.",
	},
	{
		id: 6,
		question: "How important is timing in investment decisions?",
		answer:
			"Timing is critical in venture investing. Market readiness, competitive landscape, and team maturity all influence investment timing. However, great teams can often create their own timing advantages.",
	},
	{
		id: 7,
		question:
			"How do macroeconomic factors significantly influence your investments?",
		answer:
			"Macroeconomic conditions affect funding availability, customer spending, and market dynamics. I adjust investment pace and focus areas based on economic cycles while maintaining long-term perspective.",
	},
	{
		id: 8,
		question: "How do you assess a company's competitive advantage?",
		answer:
			"I evaluate competitive moats through technology differentiation, network effects, brand strength, and market positioning. Sustainable advantages are key to long-term success.",
	},
	{
		id: 9,
		question: "What significance do industry trends hold in your strategy?",
		answer:
			"Industry trends guide my investment thesis and sector allocation. I focus on emerging technologies and changing consumer behaviors that create new market opportunities.",
	},
];

export function Philosophy() {
	const [openItems, setOpenItems] = useState(new Set());

	const toggleItem = (id) => {
		const newOpenItems = new Set(openItems);
		if (newOpenItems.has(id)) {
			newOpenItems.delete(id);
		} else {
			newOpenItems.add(id);
		}
		setOpenItems(newOpenItems);
	};

	return (
		<div className="p-8">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<h1 className="text-3xl font-bold text-white mb-8">
					Investment Philosophy
				</h1>

				{/* Profile Header */}
				<Card className="bg-[var(--background-primary)] border-none mb-8">
					<CardContent className="p-6">
						<div className="flex items-center gap-4">
							<Avatar className="h-32 w-32">
								<AvatarImage src={profilePic.src} alt="Harsh Shah" />
								<AvatarFallback className="bg-lime-500 text-white text-xl">
									HS
								</AvatarFallback>
							</Avatar>
							<div className="flex-1">
								<h2 className="text-2xl font-bold text-white mb-1">
									Harsh Shah
								</h2>
								<p className="text-gray-400 mb-1">Company: Fynd</p>
								<p className="text-gray-400 mb-1">Designation: Founder & CEO</p>
								<p className="text-gray-400">Location: Mumbai</p>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Investment Thesis */}
				<Card className="bg-[var(--background-primary)] border-none">
					<CardContent className="p-6">
						<h3 className="text-2xl font-semibold text-white mb-6">
							Investment Thesis
						</h3>

						<div className="space-y-1">
							{philosophyQuestions.map((item) => (
								<Collapsible
									key={item.id}
									open={openItems.has(item.id)}
									onOpenChange={() => toggleItem(item.id)}
									className="w-full border-b border-white/20"
								>
									<CollapsibleTrigger className="w-full">
										<div className="px-2 flex items-center justify-between py-4 px-0 transition-colors rounded-t-md cursor-pointer">
											<span className="text-left text-white font-medium">
												{item.question}
											</span>
											<ChevronDown
												className={`h-5 w-5 text-gray-400 transition-transform ${
													openItems.has(item.id) ? "rotate-180" : ""
												}`}
											/>
										</div>
									</CollapsibleTrigger>
									<AnimatePresence>
										{openItems.has(item.id) && (
											<CollapsibleContent>
												<motion.div
													initial={{ opacity: 0, height: 0 }}
													animate={{ opacity: 1, height: "auto" }}
													exit={{ opacity: 0, height: 0 }}
													transition={{ duration: 0.3 }}
													className="px-0 pb-4"
												>
													<p className="text-gray-300 leading-relaxed">
														{item.answer}
													</p>
												</motion.div>
											</CollapsibleContent>
										)}
									</AnimatePresence>
								</Collapsible>
							))}
						</div>
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
}
