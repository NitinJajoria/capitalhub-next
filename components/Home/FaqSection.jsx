"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Avatar1 from "../../public/Images/avatars/Avatar1.jpg";
import Avatar2 from "../../public/Images/avatars/Avatar2.png";
import Avatar3 from "../../public/Images/avatars/Avatar3.jpg";

export function FaqSection() {
	const [openIndex, setOpenIndex] = useState(0);

	const Avatars = [Avatar1, Avatar2, Avatar3];

	const faqs = [
		{
			question: "Is there a free trial available?",
			answer:
				"Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
		},
		{
			question: "Can I change my plan later?",
			answer:
				"Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you'll be charged the prorated amount for the remainder of the billing cycle. If you downgrade, you'll receive credit towards your next billing cycle.",
		},
		{
			question: "What is your cancellation policy?",
			answer:
				"You can cancel your subscription at any time. When you cancel, you'll retain access to your account until the end of your current billing period.",
		},
		{
			question: "Can other info be added to an invoice?",
			answer:
				"Yes, you can add additional information to your invoices, such as your PO number, contact information, or any other details you need to include for your records or for your customers.",
		},
		{
			question: "How does billing work?",
			answer:
				"We offer both monthly and annual billing options. When you sign up, you'll be charged for the first month or year, depending on your billing cycle. After that, you'll be automatically charged at the beginning of each billing period.",
		},
		{
			question: "How do I change my account email?",
			answer:
				"You can change your account email from your account settings page. We'll send a verification email to your new address to confirm the change.",
		},
	];

	const toggleFaq = (index) => {
		setOpenIndex(openIndex === index ? -1 : index);
	};

	return (
		<section className="py-20 relative overflow-hidden">
			{/* <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,100,0.05),transparent_70%)]"></div>
			</div> */}

			<div className="relative z-10">
				<motion.div
					className="text-center mb-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-2">
						Frequently asked questions
					</h2>
					<p className="text-gray-400">
						Everything you need to know about the product and billing.
					</p>
				</motion.div>

				<div className="max-w-3xl mx-auto">
					{faqs.map((faq, index) => (
						<motion.div
							key={index}
							className="border-b border-gray-800 py-5"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.05 }}
							viewport={{ once: true }}
						>
							<button
								className="flex justify-between items-center w-full text-left"
								onClick={() => toggleFaq(index)}
							>
								<h3 className="text-lg font-medium">{faq.question}</h3>
								<div
									className={`ml-2 p-1 rounded-full ${
										openIndex === index
											? "bg-orange-900/30 text-orange-400"
											: "bg-gray-900/50 text-gray-400"
									}`}
								>
									{openIndex === index ? (
										<Minus className="w-4 h-4" />
									) : (
										<Plus className="w-4 h-4" />
									)}
								</div>
							</button>
							<AnimatePresence>
								{openIndex === index && (
									<motion.div
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: "auto", opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										transition={{ duration: 0.3 }}
										className="overflow-hidden"
									>
										<p className="mt-4 text-gray-400">{faq.answer}</p>
									</motion.div>
								)}
							</AnimatePresence>
						</motion.div>
					))}
				</div>

				<motion.div
					className="mt-16 text-center bg-gray-900/30 max-w-3xl mx-auto p-8 rounded-xl border border-gray-800"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					viewport={{ once: true }}
				>
					<div className="flex justify-center mb-6">
						<div className="flex -space-x-2">
							{Avatars.map((pic, i) => (
								<Avatar key={i} className="border-2 border-black w-10 h-10">
									<AvatarImage src={pic.src} />
									<AvatarFallback>U{i}</AvatarFallback>
								</Avatar>
							))}
						</div>
					</div>
					<h3 className="text-xl font-semibold mb-2 text-orange-400">
						Still have questions?
					</h3>
					<p className="text-gray-400 mb-6">
						Can't find the answer you're looking for? Please chat to our
						friendly team.
					</p>
					<motion.button
						className="bg-orange-500 hover:bg-orange-600 text-black font-medium px-6 py-3 rounded-full"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						Get in touch
					</motion.button>
				</motion.div>
			</div>
		</section>
	);
}
