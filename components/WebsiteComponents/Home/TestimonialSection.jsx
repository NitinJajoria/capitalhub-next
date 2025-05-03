"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Import different avatar images
import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";
import Avatar4 from "@/public/Images/avatars/Avatar4.png";
import Avatar5 from "@/public/Images/avatars/Avatar5.png";

export function TestimonialSection({ highlightColor }) {
	const [emblaRef, emblaApi] = useEmblaCarousel(
		{
			loop: true,
			align: "start",
			slidesToScroll: 1,
		},
		[Autoplay({ delay: 5000, stopOnInteraction: false, playOnInit: true })]
	);

	const scrollPrev = useCallback(() => {
		if (emblaApi) emblaApi.scrollPrev();
	}, [emblaApi]);

	const scrollNext = useCallback(() => {
		if (emblaApi) emblaApi.scrollNext();
	}, [emblaApi]);

	const testimonials = [
		{
			name: "Ethan Williams",
			role: "Digital Marketing Specialist",
			content:
				"Experience a payment app built on simplicity and transparency. No hidden fees, just a seamless user experience that makes every transaction easy and stress-free. Say goodbye to confusion and hello to straightforward payments.",
			avatar: Avatar1,
		},
		{
			name: "Daniel Thompson",
			role: "Product Designer",
			content:
				"Discover a payment app focused on transparency. Enjoy a seamless experience with no hidden fees, providing clarity and efficiency in every transaction. It's designed to put your mind at ease with your payments.",
			avatar: Avatar2,
		},
		{
			name: "Sophia Rodriguez",
			role: "Financial Analyst",
			content:
				"This payment platform has transformed how I manage transactions. The intuitive interface and real-time tracking features make it incredibly easy to monitor expenses. I've recommended it to all my colleagues.",
			avatar: Avatar3,
		},
		{
			name: "Michael Chen",
			role: "E-commerce Entrepreneur",
			content:
				"As a business owner, I needed a reliable payment solution that could scale with my company. This app provides excellent integration options and the customer service team has been remarkably responsive to all my questions.",
			avatar: Avatar4,
		},
		{
			name: "Olivia Johnson",
			role: "UX Researcher",
			content:
				"The thoughtful design of this payment system stands out from competitors. It anticipates user needs and streamlines processes that are typically cumbersome. It's refreshing to use a financial tool that puts user experience first.",
			avatar: Avatar5,
		},
	];

	return (
		<section className="py-20 relative overflow-hidden">
			<div className="relative z-10">
				<div className="max-w-6xl mx-auto">
					<motion.div
						className="mb-12"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						viewport={{ once: true }}
					>
						<div
							className={`uppercase font-medium mb-2 text-center text-${highlightColor}-400`}
						>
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
						<div className="overflow-hidden" ref={emblaRef}>
							<div className="flex">
								{testimonials.map((testimonial, index) => (
									<div key={index} className="flex-none w-[50%] px-3">
										<motion.div
											className={`bg-gray-900/30 p-6 rounded-xl border border-gray-800 ring-1 ${
												highlightColor === "orange"
													? "ring-orange-600/30"
													: "ring-green-500/30"
											} h-full`}
											initial={{ opacity: 0, y: 20 }}
											whileInView={{ opacity: 1, y: 0 }}
											transition={{ duration: 0.5 }}
											viewport={{ once: true }}
										>
											<div className="flex mb-4">
												{[1, 2, 3, 4, 5].map((star) => (
													<Star
														key={star}
														className="w-4 h-4 text-yellow-500 fill-yellow-500"
													/>
												))}
											</div>
											<p className="text-gray-300 mb-6">
												{testimonial.content}
											</p>
											<div className="flex items-center mt-auto">
												<Avatar className="mr-3">
													<AvatarImage src={testimonial.avatar.src} />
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
									</div>
								))}
							</div>
						</div>

						<div className="flex justify-center mt-8 space-x-2">
							<motion.button
								onClick={scrollPrev}
								className="p-2 rounded-full bg-gray-900/50 hover:bg-gray-800/70 border border-gray-800"
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
							>
								<ChevronLeft className="w-5 h-5" />
							</motion.button>
							<motion.button
								onClick={scrollNext}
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
