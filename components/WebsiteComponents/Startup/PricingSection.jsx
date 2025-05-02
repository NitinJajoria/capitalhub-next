// "use client";

// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Check } from "lucide-react";

// export default function PricingSection() {
// 	const ref = useRef(null);
// 	const isInView = useInView(ref, { once: true, amount: 0.2 });

// 	const plans = [
// 		{
// 			name: "Basic",
// 			price: "₹3,000",
// 			period: "/month",
// 			description:
// 				"Our Basic Plan is the perfect entry point for those who need core features to get started.",
// 			features: ["Case Management", "Task Management", "Basic Security"],
// 		},
// 		{
// 			name: "Pro",
// 			price: "₹10,000",
// 			period: "/month",
// 			description:
// 				"Step up your game with our Pro Plan designed for those who demand more from their investment tools.",
// 			features: [
// 				"Unlimited eSignature",
// 				"Custom Fields",
// 				"Strong Security",
// 				"Client Intake Management",
// 			],
// 			popular: true,
// 		},
// 		{
// 			name: "Advance",
// 			price: "₹20,000",
// 			period: "/month",
// 			description:
// 				"The Advance plan is the pinnacle of our offerings, meticulously crafted for those who demand excellence in every aspect.",
// 			features: [
// 				"Everything in Basic & Pro",
// 				"Advanced Document",
// 				"Advance Security",
// 			],
// 		},
// 	];

// 	return (
// 		<section
// 			data-scroll-section
// 			className="py-20 relative overflow-hidden"
// 			ref={ref}
// 		>
// 			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
// 				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
// 			</div>

// 			<div className="relative z-10">
// 				<motion.div
// 					className="text-center mb-16"
// 					initial={{ opacity: 0, y: 20 }}
// 					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
// 					transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
// 					data-scroll
// 					data-scroll-speed="0.1"
// 				>
// 					<h2 className="text-3xl md:text-4xl font-bold mb-4">
// 						Simple and Affordable
// 					</h2>
// 					<h3 className="text-2xl md:text-3xl font-bold">Pricing Plans</h3>
// 				</motion.div>

// 				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
// 					{plans.map((plan, index) => (
// 						<motion.div
// 							key={index}
// 							className={`bg-black/30 border ${
// 								plan.popular ? "border-orange-500/30" : "border-gray-800"
// 							} rounded-lg overflow-hidden relative`}
// 							initial={{ opacity: 0, y: 50 }}
// 							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
// 							transition={{ duration: 0.5, delay: index * 0.1 }}
// 							data-scroll
// 							data-scroll-speed={0.05 * (index + 1)}
// 						>
// 							{plan.popular && (
// 								<div className="absolute top-0 right-0">
// 									<div className="bg-orange-500 text-black text-xs font-bold px-3 py-1 transform rotate-0 origin-top-right">
// 										POPULAR
// 									</div>
// 								</div>
// 							)}
// 							<div className="p-6">
// 								<h3 className="text-xl font-bold mb-2">{plan.name}</h3>
// 								<div className="flex items-baseline mb-4">
// 									<span className="text-3xl font-bold">{plan.price}</span>
// 									<span className="text-gray-400 text-sm">{plan.period}</span>
// 								</div>
// 								<p className="text-gray-400 text-sm mb-6">{plan.description}</p>

// 								<div className="border-t border-gray-800 my-6"></div>
// 								<div className="uppercase text-xs font-bold text-gray-400 mb-4">
// 									FEATURES
// 								</div>

// 								<ul className="space-y-3 mb-6">
// 									{plan.features.map((feature, i) => (
// 										<li key={i} className="flex items-center">
// 											<Check className="w-4 h-4 text-green-500 mr-2" />
// 											<span className="text-sm">{feature}</span>
// 										</li>
// 									))}
// 								</ul>

// 								<Button
// 									className={`w-full rounded-full ${
// 										plan.popular
// 											? "bg-orange-500 hover:bg-orange-600 text-white"
// 											: "bg-black border border-gray-800 hover:bg-gray-900"
// 									}`}
// 								>
// 									Purchase Now
// 								</Button>
// 							</div>
// 						</motion.div>
// 					))}
// 				</div>
// 			</div>
// 		</section>
// 	);
// }

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function PricingSection() {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.2 });

	const plans = [
		// {
		// 	name: "Basic",
		// 	price: "₹3,000",
		// 	period: "/month",
		// 	description:
		// 		"Our Basic Plan is the perfect entry point for those who need core features to get started.",
		// 	features: ["Case Management", "Task Management", "Basic Security"],
		// },
		{
			name: "Pro",
			price: "₹10,000",
			period: "/month",
			description:
				"Step up your game with our Pro Plan designed for those who demand more from their investment tools.",
			features: [
				"Unlimited eSignature",
				"Custom Fields",
				"Strong Security",
				"Client Intake Management",
			],
			popular: true,
		},
		// {
		// 	name: "Advance",
		// 	price: "₹20,000",
		// 	period: "/month",
		// 	description:
		// 		"The Advance plan is the pinnacle of our offerings, meticulously crafted for those who demand excellence in every aspect.",
		// 	features: [
		// 		"Everything in Basic & Pro",
		// 		"Advanced Document",
		// 		"Advance Security",
		// 	],
		// },
	];

	return (
		<section className="py-20 relative overflow-hidden" ref={ref}>
			<div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,100,50,0.05),transparent_70%)]"></div>
			</div>

			<div className="relative z-10">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 20 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Simple and Affordable
					</h2>
					<h3 className="text-2xl md:text-3xl font-bold">Pricing Plans</h3>
				</motion.div>

				<div className="flex justify-center max-w-5xl mx-auto">
					{plans.map((plan, index) => (
						<motion.div
							key={index}
							className={`bg-black/30 border max-w-[350px] ${
								plan.popular ? "border-orange-500/30" : "border-gray-800"
							} rounded-lg overflow-hidden relative`}
							initial={{ opacity: 0, y: 50 }}
							animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							whileHover={{
								scale: 1.03,
								boxShadow: "0 0 15px rgba(253, 89, 1, 0.2)",
							}}
						>
							{plan.popular && (
								<div className="absolute top-0 right-0">
									<div className="bg-orange-500 text-black text-xs font-bold px-3 py-1 transform rotate-0 origin-top-right">
										POPULAR
									</div>
								</div>
							)}
							<div className="p-6">
								<h3 className="text-xl font-bold mb-2">{plan.name}</h3>
								<div className="flex items-baseline mb-4">
									<span className="text-3xl font-bold">{plan.price}</span>
									<span className="text-gray-400 text-sm">{plan.period}</span>
								</div>
								<p className="text-gray-400 text-sm mb-6">{plan.description}</p>

								<div className="border-t border-gray-800 my-6"></div>
								<div className="uppercase text-xs font-bold text-gray-400 mb-4">
									FEATURES
								</div>

								<ul className="space-y-3 mb-6">
									{plan.features.map((feature, i) => (
										<li key={i} className="flex items-center">
											<Check className="w-4 h-4 text-green-500 mr-2" />
											<span className="text-sm">{feature}</span>
										</li>
									))}
								</ul>

								<Button
									className={`w-full rounded-full ${
										plan.popular
											? "bg-orange-500 hover:bg-orange-600 text-white"
											: "bg-black border border-gray-800 hover:bg-gray-900"
									}`}
								>
									Purchase Now
								</Button>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
