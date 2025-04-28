"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CustomButton from "@/components/Shared/CustomButton";

import Avatar1 from "@/public/Images/avatars/Avatar1.jpg";
import Avatar2 from "@/public/Images/avatars/Avatar2.png";
import Avatar3 from "@/public/Images/avatars/Avatar3.jpg";
import Avatar4 from "@/public/Images/avatars/Avatar4.png";

export default function TestimonialsSection() {
	const [emblaRef, emblaApi] = useEmblaCarousel(
		{
			loop: true,
			align: "start",
			slidesToScroll: 1,
		},
		[Autoplay({ delay: 5000, stopOnInteraction: false, playOnInit: true })]
	);

	const testimonials = [
		{
			name: "Ayaan Malik",
			company: "Tecklytics",
			image: Avatar1,
			quote:
				"It's like Shark Tank + Product Hunt, with real feedback that actually helped us grow.",
		},
		{
			name: "Shruti R",
			company: "Madwish",
			image: Avatar2,
			quote: "We got investor DMs, 500+ visits, and priceless community input.",
		},
		{
			name: "Vinay Kumar",
			company: "Tally",
			image: Avatar3,
			quote:
				"It's like Shark Tank + Product Hunt, with real feedback that actually helped us grow.",
		},
		{
			name: "Krishna Kumar",
			company: "Zomato",
			image: Avatar4,
			quote: "We got investor DMs, 500+ visits, and priceless community input.",
		},
	];

	const features = [
		{
			text: "Only 100 Startups Onboarded Monthly",
		},
		{
			text: "Top 3 Startups Will Receive Funding up to ₹1 Crore",
		},
		{
			text: "It's Free. It's Fast. It's Fierce.",
		},
	];

	return (
		<section className="py-20 bg-black relative max-w-[90%] mx-auto">
			<div className="container mx-auto px-4">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-3xl font-bold text-center mb-12"
				>
					What Founders Are Saying
				</motion.h2>

				<div className="relative mb-15">
					<div className="overflow-hidden" ref={emblaRef}>
						<div className="flex">
							{testimonials.map((testimonial, index) => (
								<div key={index} className="flex-none w-[50%] px-3">
									<motion.div
										key={index}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										transition={{ duration: 0.5 }}
										viewport={{ once: true }}
										className="bg-[#20202066] p-6 rounded-xl border border-[#414141] h-full flex-grow"
									>
										<div className="flex items-center mb-4">
											<Avatar className="h-12 w-12 mr-4">
												<AvatarImage
													src={testimonial.image.src || "/placeholder.svg"}
													alt={testimonial.name}
												/>
												<AvatarFallback>
													{testimonial.name.charAt(0)}
												</AvatarFallback>
											</Avatar>
											<div>
												<h3 className="font-bold text-orange-500">
													{testimonial.name}
												</h3>
												<p className="text-sm text-gray-400">
													{testimonial.company}
												</p>
											</div>
										</div>
										<p className="text-gray-300">"{testimonial.quote}"</p>
									</motion.div>
								</div>
							))}
						</div>
					</div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					viewport={{ once: true }}
					className="text-center mb-12"
				>
					<h2 className="text-3xl font-bold mb-4">
						This Is Your Stage.{" "}
						<span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 via-orange-300 to-white ">
							Own It.
						</span>
					</h2>
					<p className="text-xl text-gray-300 mb-6">
						You've built something that deserves attention. Stop waiting. Start
						competing.
					</p>
					<p className="text-orange-500 font-bold mb-10">
						Get featured, funded, and fired up.
					</p>

					<div className="flex flex-wrap justify-center gap-4 mb-10">
						{features.map((feature, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 10 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								viewport={{ once: true }}
								className="px-4 py-2 border-t-2 border-green-500/80 border-t-green-600 border-t-2 hover:bg-linear-to-b from-transparent to-green-600/20 hover:border-b-green-600 hover:border-b-2 hover:border-t-gray-800 hover:border-t-1 rounded-full bg-black/50 text-sm font-medium transition-all duration-600 ease-in-out cursor-pointer"
							>
								{feature.text}
							</motion.div>
						))}
					</div>

					<CustomButton label="Apply Now" background="bg-black/50" />
				</motion.div>
			</div>
		</section>
	);
}
