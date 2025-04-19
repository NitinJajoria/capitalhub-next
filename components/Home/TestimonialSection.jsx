"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function TestimonialSection() {
	const [activeIndex, setActiveIndex] = useState(0);

	const testimonials = [
		{
			name: "Ethan Williams",
			role: "Digital Marketing Specialist",
			content:
				"Experience a payment app built on simplicity and transparency. No hidden fees, just a seamless user experience that makes every transaction easy and stress-free. Say goodbye to confusion and hello to straightforward payments.",
		},
		{
			name: "Daniel Thompson",
			role: "Product Designer",
			content:
				"Discover a payment app focused on transparency. Enjoy a seamless experience with no hidden fees, providing clarity and efficiency in every transaction. It's designed to put your mind at ease with your payments.",
		},
	];

	const nextTestimonial = () => {
		setActiveIndex((prev) => (prev + 1) % testimonials.length);
	};

	const prevTestimonial = () => {
		setActiveIndex(
			(prev) => (prev - 1 + testimonials.length) % testimonials.length
		);
	};

	return (
		<section className="py-20 relative overflow-hidden">
			{/* <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black/80 z-0">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,100,0.05),transparent_70%)]"></div>
			</div> */}

			<div className="relative z-10">
				<div className="max-w-4xl mx-auto">
					<motion.div
						className="mb-12"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
					>
						<div className="text-orange-400 uppercase font-medium mb-2 text-center">
							TESTIMONIAL
						</div>
						<h2 className="text-3xl md:text-4xl font-bold text-center">
							We've build trust with
							<br />
							reviews from real users
						</h2>
						<p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
							Boost your credibility by featuring genuine testimonials from real
							users, showcasing their positive experiences and satisfaction with
							our services.
						</p>
					</motion.div>

					<div className="relative">
						<AnimatePresence mode="wait">
							<motion.div
								key={activeIndex}
								className="grid grid-cols-1 md:grid-cols-2 gap-6"
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -20 }}
								transition={{ duration: 0.5 }}
							>
								{testimonials.map((testimonial, index) => (
									<motion.div
										key={index}
										className={`bg-gray-900/30 p-6 rounded-xl border border-gray-800 ${
											index === activeIndex ? "ring-1 ring-orange-600/30" : ""
										}`}
										initial={{ opacity: 0, y: 20 }}
										animate={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5, delay: index * 0.1 }}
									>
										<div className="flex mb-4">
											{[1, 2, 3, 4, 5].map((star) => (
												<Star
													key={star}
													className="w-4 h-4 text-yellow-500 fill-yellow-500"
												/>
											))}
										</div>
										<p className="text-gray-300 mb-6">{testimonial.content}</p>
										<div className="flex items-center">
											<Avatar className="mr-3">
												<AvatarImage
													src={`/placeholder.svg?height=40&width=40`}
												/>
												<AvatarFallback>
													{testimonial.name.charAt(0)}
												</AvatarFallback>
											</Avatar>
											<div>
												<div className="font-medium">{testimonial.name}</div>
												<div className="text-sm text-gray-400">
													{testimonial.role}
												</div>
											</div>
										</div>
									</motion.div>
								))}
							</motion.div>
						</AnimatePresence>

						<div className="flex justify-center mt-8 space-x-2">
							<motion.button
								onClick={prevTestimonial}
								className="p-2 rounded-full bg-gray-900/50 hover:bg-gray-800/70 border border-gray-800"
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
							>
								<ChevronLeft className="w-5 h-5" />
							</motion.button>
							<motion.button
								onClick={nextTestimonial}
								className="p-2 rounded-full bg-gray-900/50 hover:bg-gray-800/70 border border-gray-800"
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
							>
								<ChevronRight className="w-5 h-5" />
							</motion.button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
