"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Search,
	Mail,
	User,
	HelpCircle,
	Phone,
	ChevronDown,
	ChevronUp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import ContactForm from "@/components/StartupSection/Help/ContactForm.jsx";
import { faqData } from "@/constants/FaqData.js";
import CategoryCard from "@/components/StartupSection/Help/CategoryCard.jsx";
import EmailCard from "@/components/StartupSection/Help/EmailCard.jsx";
import { useCurrentSection } from "@/hooks/useCurrentSection";

export default function Help() {
	const { currentSection, highlightColor } = useCurrentSection();
	const [searchQuery, setSearchQuery] = useState("");
	const [activeTab, setActiveTab] = useState("account");
	const [expandedQuestions, setExpandedQuestions] = useState({});

	// Filter FAQs based on search query
	const filteredFaqs = faqData.filter(
		(faq) =>
			faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
			faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
	);

	// Toggle FAQ expansion
	const toggleQuestion = (id) => {
		setExpandedQuestions((prev) => ({
			...prev,
			[id]: !prev[id],
		}));
	};

	// Group FAQs by category
	const faqsByCategory = filteredFaqs.reduce((acc, faq) => {
		if (!acc[faq.category]) {
			acc[faq.category] = [];
		}
		acc[faq.category].push(faq);
		return acc;
	}, {});

	return (
		<div className="min-h-screen bg-[var(--background-primary)] text-white m-6 rounded-lg">
			<div className="p-4 md:p-8">
				{/* Header */}
				<div className="flex items-center gap-3 mb-8">
					<div
						className={`h-10 w-10 rounded-full bg-${highlightColor}-500 flex items-center justify-center`}
					>
						<HelpCircle className="h-6 w-6 text-white" />
					</div>
					<h1 className="text-2xl font-bold">Help Center</h1>
				</div>

				{/* Hero Section */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="mb-12 text-center"
				>
					<h2 className="text-4xl font-bold mb-6">Hello, how can we help?</h2>
					<div className="max-w-2xl mx-auto relative">
						<Input
							type="text"
							placeholder="Search for help..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="pl-10 py-6 bg-[var(--background-secondary)] border-none text-white"
						/>
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
					</div>
					<p className="mt-4 text-gray-400">
						Or choose a category to quickly find the help you need
					</p>
				</motion.div>

				{/* Category Cards */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
					<CategoryCard
						icon={<User className="h-8 w-8" />}
						title="Account & Profile"
						description="Manage your account settings"
						onClick={() => setActiveTab("account")}
					/>
					<CategoryCard
						icon={<Mail className="h-8 w-8" />}
						title="Email Support"
						description="Send us an email with your query"
						onClick={() => setActiveTab("email")}
					/>
					<CategoryCard
						icon={<Phone className="h-8 w-8" />}
						title="Contact Us"
						description="Get in touch with our support team"
						onClick={() => setActiveTab("contact")}
					/>
					<CategoryCard
						icon={<HelpCircle className="h-8 w-8" />}
						title="FAQs"
						description="Find answers to common questions"
						onClick={() => setActiveTab("faq")}
					/>
				</div>

				{/* Tabs Content */}
				<Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
					<TabsList className="grid grid-cols-4 gap-4 mb-8 bg-[var(--background-secondary)] rounded-full">
						<TabsTrigger
							value="account"
							className={`cursor-pointer rounded-full ${
								activeTab === "account"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
									: `hover:bg-${highlightColor}-500/50`
							}`}
						>
							Account
						</TabsTrigger>
						<TabsTrigger
							value="email"
							className={`cursor-pointer rounded-full ${
								activeTab === "email"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
									: `hover:bg-${highlightColor}-500/50`
							}`}
						>
							Email
						</TabsTrigger>

						<TabsTrigger
							value="contact"
							className={`cursor-pointer rounded-full ${
								activeTab === "contact"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
									: `hover:bg-${highlightColor}-500/50`
							}`}
						>
							Contact
						</TabsTrigger>
						<TabsTrigger
							value="faq"
							className={`cursor-pointer rounded-full ${
								activeTab === "faq"
									? `bg-${highlightColor}-500 hover:bg-${highlightColor}-600`
									: `hover:bg-${highlightColor}-500/50`
							}`}
						>
							FAQs
						</TabsTrigger>
					</TabsList>

					<TabsContent value="faq">
						<div className="flex items-center gap-3 mb-6">
							<div
								className={`h-8 w-8 rounded-full bg-${highlightColor}-500 flex items-center justify-center`}
							>
								<HelpCircle className="h-5 w-5 text-white" />
							</div>
							<h3 className="text-xl font-bold">Frequently Asked Questions</h3>
						</div>

						{Object.keys(faqsByCategory).length === 0 ? (
							<div className="text-center py-12 bg-[var(--background-secondary)] rounded-lg">
								<p className="text-gray-400">
									No results found for "{searchQuery}"
								</p>
								<Button
									variant="link"
									onClick={() => setSearchQuery("")}
									className={`text-${highlightColor}-500 mt-2`}
								>
									Clear search
								</Button>
							</div>
						) : (
							Object.entries(faqsByCategory).map(([category, faqs]) => (
								<div key={category} className="mb-8">
									<div className="flex items-center gap-2 mb-4">
										<h4 className="text-lg font-medium">{category}</h4>
										<Badge
											variant="outline"
											className={`bg-${highlightColor}-500/10 text-${highlightColor}-500 border-${highlightColor}-500/20`}
										>
											{faqs.length}
										</Badge>
									</div>
									<div className="space-y-4">
										{faqs.map((faq) => (
											<motion.div
												key={faq.id}
												initial={{ opacity: 0 }}
												animate={{ opacity: 1 }}
												transition={{ duration: 0.3 }}
												className="bg-[var(--background-secondary)] rounded-lg overflow-hidden"
											>
												<button
													className="w-full px-6 py-4 text-left flex justify-between items-center"
													onClick={() => toggleQuestion(faq.id)}
												>
													<span className="font-medium">{faq.question}</span>
													{expandedQuestions[faq.id] ? (
														<ChevronUp className="h-5 w-5 text-gray-400" />
													) : (
														<ChevronDown className="h-5 w-5 text-gray-400" />
													)}
												</button>
												{expandedQuestions[faq.id] && (
													<motion.div
														initial={{ height: 0, opacity: 0 }}
														animate={{ height: "auto", opacity: 1 }}
														exit={{ height: 0, opacity: 0 }}
														transition={{ duration: 0.3 }}
														className="px-6 pb-4"
													>
														<p className="text-gray-400">{faq.answer}</p>
													</motion.div>
												)}
											</motion.div>
										))}
									</div>
								</div>
							))
						)}
					</TabsContent>

					<TabsContent value="contact">
						<div className="bg-[var(--background-secondary)] p-6 rounded-lg">
							<h3 className="text-xl font-bold mb-6">Contact Us</h3>
							<ContactForm />
						</div>
					</TabsContent>

					<TabsContent value="email">
						<div className="bg-[var(--background-secondary)] p-6 rounded-lg">
							<h3 className="text-xl font-bold mb-6">Email Support</h3>
							<div className="space-y-4">
								<p>
									You can reach our support team at the following email
									addresses:
								</p>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
									<EmailCard
										title="General Support"
										email="support@example.com"
										description="For general inquiries and assistance"
									/>
									<EmailCard
										title="Technical Support"
										email="tech@example.com"
										description="For technical issues and troubleshooting"
									/>
									<EmailCard
										title="Billing Support"
										email="billing@example.com"
										description="For payment and subscription inquiries"
									/>
									<EmailCard
										title="Feedback"
										email="feedback@example.com"
										description="Share your thoughts and suggestions"
									/>
								</div>
							</div>
						</div>
					</TabsContent>

					<TabsContent value="account">
						<div className="bg-[var(--background-secondary)] p-6 rounded-lg">
							<h3 className="text-xl font-bold mb-6">Account & Profile Help</h3>
							<div className="space-y-6">
								<div className="space-y-2">
									<h4 className="text-lg font-medium">Managing Your Account</h4>
									<p className="text-gray-400">
										Learn how to update your profile information, change your
										password, and manage your account settings.
									</p>
									<Button
										variant="link"
										className={`text-${highlightColor}-500 p-0`}
									>
										View Account Guide
									</Button>
								</div>

								<div className="space-y-2">
									<h4 className="text-lg font-medium">Profile Optimization</h4>
									<p className="text-gray-400">
										Tips and best practices for optimizing your profile to get
										the most out of our platform.
									</p>
									<Button
										variant="link"
										className={`text-${highlightColor}-500 p-0`}
									>
										View Optimization Guide
									</Button>
								</div>

								<div className="space-y-2">
									<h4 className="text-lg font-medium">Privacy & Security</h4>
									<p className="text-gray-400">
										Information about how we protect your data and how you can
										enhance your account security.
									</p>
									<Button
										variant="link"
										className={`text-${highlightColor}-500 p-0`}
									>
										View Privacy Guide
									</Button>
								</div>
							</div>
						</div>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
}
