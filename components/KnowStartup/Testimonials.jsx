"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Typewriter from "typewriter-effect";

import ComaImg from "@/public/Images/websiteImages/Picture1.png";
import ComaImg2 from "@/public/Images/websiteImages/Picture2.png";
import Pic1 from "@/public/Images/websiteImages/Picture3.png";
import Pic2 from "@/public/Images/websiteImages/Picture4.png";
import Pic3 from "@/public/Images/websiteImages/Picture5.png";
import Pic4 from "@/public/Images/websiteImages/Picture6.png";
import Pic5 from "@/public/Images/websiteImages/Picture7.png";
import Pic6 from "@/public/Images/websiteImages/Picture8.png";
import Pic7 from "@/public/Images/websiteImages/Picture9.png";
import Pic8 from "@/public/Images/websiteImages/Picture10.png";

const Testimonials = () => {
	const [currentTestimonial, setCurrentTestimonial] = useState(0);

	// Animation variants
	const titleVariants = {
		hidden: { opacity: 0, y: 30 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.8,
				ease: "easeOut",
			},
		},
	};

	const testimonialVariants = {
		hidden: { opacity: 0, scale: 0.95 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: {
				duration: 0.8,
				delay: 0.3,
				ease: "easeOut",
			},
		},
	};

	const floatingImageVariants = {
		animate: (custom) => ({
			y: [0, custom.yOffset, 0],
			rotate: [0, custom.rotation, 0],
			transition: {
				duration: custom.duration,
				repeat: Infinity,
				ease: "easeInOut",
				delay: custom.delay,
			},
		}),
	};

	// Testimonial data
	const testimonials = [
		{
			text: "Elementum delivered the site within the timeline as they requested. In the end, we found a 50% increase in traffic within days since its launch. Their ability to use new technologies proved to be easy to use and reliable.",
			name: "Sarah Johnson",
			position: "Marketing Director",
			avatar: Pic1,
		},
		{
			text: "Working with Elementum transformed our online presence completely. Our conversion rates increased by 35% and customer feedback has been overwhelmingly positive about the new user experience.",
			name: "Michael Chen",
			position: "E-Commerce Manager",
			avatar: Pic2,
		},
		{
			text: "The team at Elementum truly understands modern web development. They built us a lightning-fast site that's both beautiful and functional. Our bounce rate decreased by 40% after launch.",
			name: "Emma Rodriguez",
			position: "Startup Founder",
			avatar: Pic3,
		},
		{
			text: "I was impressed by how Elementum handled our complex project requirements. The final product exceeded our expectations and has made managing our content so much easier than before.",
			name: "David Kim",
			position: "Content Strategist",
			avatar: Pic5,
		},
		{
			text: "Elementum's attention to detail is unmatched. They carefully considered every aspect of user experience and delivered a website that perfectly represents our brand while performing flawlessly.",
			name: "Olivia Patel",
			position: "Brand Director",
			avatar: Pic7,
		},
	];

	// Auto-rotate testimonials
	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
		}, 10000); // Change testimonial every 10 seconds

		return () => clearInterval(interval);
	}, [testimonials.length]);

	// Image data for animations
	const floatingImages = [
		{
			src: Pic1,
			alt: "Pic1",
			className: "absolute left-52 top-4 w-24 h-24",
			custom: { yOffset: -15, rotation: 5, duration: 4, delay: 0 },
		},
		{
			src: Pic2,
			alt: "Pic2",
			className: "absolute left-52 top-52 w-48 h-48",
			custom: { yOffset: 15, rotation: -3, duration: 5, delay: 0.5 },
		},
		{
			src: Pic3,
			alt: "Pic3",
			className: "absolute left-24 top-52 w-12 h-12",
			custom: { yOffset: -10, rotation: 8, duration: 3.5, delay: 1 },
		},
		{
			src: Pic4,
			alt: "Pic4",
			className: "absolute left-24 top-96 w-24 h-24",
			custom: { yOffset: 12, rotation: -4, duration: 4.5, delay: 1.5 },
		},
		{
			src: Pic5,
			alt: "Pic5",
			className: "absolute right-72 top-80 w-32 h-w-32",
			custom: { yOffset: -18, rotation: 6, duration: 5, delay: 0.3 },
		},
		{
			src: Pic6,
			alt: "Pic6",
			className: "absolute right-24 top-52 w-48 h-48",
			custom: { yOffset: 20, rotation: -5, duration: 5.5, delay: 0.8 },
		},
		{
			src: Pic7,
			alt: "Pic7",
			className: "absolute right-52 top-24 w-12 h-w-12",
			custom: { yOffset: -8, rotation: 10, duration: 3, delay: 1.2 },
		},
		{
			src: Pic8,
			alt: "Pic8",
			className: "absolute right-24 top-0 w-24 h-24",
			custom: { yOffset: 10, rotation: -7, duration: 4, delay: 0.6 },
		},
	];

	// Mobile images data with z-index for overlapping effect
	const mobileImages = [
		{ src: Pic1, alt: "Pic1", zIndex: 10, delay: 0 },
		{ src: Pic2, alt: "Pic2", zIndex: 20, delay: 0.1 },
		{ src: Pic3, alt: "Pic3", zIndex: 30, delay: 0.2 },
		{ src: Pic4, alt: "Pic4", zIndex: 40, delay: 0.3 },
		{ src: Pic5, alt: "Pic5", zIndex: 50, delay: 0.4 },
		{ src: Pic6, alt: "Pic6", zIndex: 60, delay: 0.5 },
		{ src: Pic7, alt: "Pic7", zIndex: 70, delay: 0.6 },
		{ src: Pic8, alt: "Pic8", zIndex: 80, delay: 0.7 },
	];

	return (
		<section className="w-full py-12 px-8 flex flex-col justify-center items-center relative overflow-hidden">
			{/* Heading */}
			<motion.div
				className="text-center"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: "-50px" }}
				variants={titleVariants}
			>
				<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
					<motion.span
						className="bg-[#8484843f] rounded-full py-1 px-3"
						whileHover={{ backgroundColor: "#84848470", scale: 1.05 }}
						transition={{ duration: 0.3 }}
					>
						What
					</motion.span>{" "}
					our customer
				</h1>
				<motion.h1
					className="text-3xl md:text-4xl lg:text-5xl font-bold pb-2 border-b-4 border-yellow-600 inline-block"
					whileHover={{
						borderColor: "#f59e0b",
						scale: 1.02,
						transition: { duration: 0.3 },
					}}
				>
					say about us
				</motion.h1>
			</motion.div>

			<motion.div
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, margin: "-50px" }}
				variants={testimonialVariants}
				whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
				transition={{ duration: 0.3 }}
				className="w-full md:w-[90%] lg:w-[80%] xl:w-[50%] my-11 mx-auto flex flex-col justify-center items-center bg-[#d7eedd4d] rounded-3xl"
			>
				<div className="text-center text-lg md:text-xl lg:text-2xl py-6 px-8 relative">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 0.5 }}
					>
						<Image
							src={ComaImg}
							alt="ComaImg"
							width={35}
							height={35}
							className="w-9 h-auto"
						/>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.7 }}
						className="w-full lg:w-[800px]  my-4 h-fit"
					>
						<div className="typewriter-container font-medium">
							<Typewriter
								options={{
									strings: testimonials.map((t) => t.text),
									autoStart: true,
									loop: true,
									delay: 50,
									deleteSpeed: 10,
									pauseFor: 3000,
								}}
							/>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 0.5 }}
						className="flex justify-end"
					>
						<Image
							src={ComaImg2}
							alt="ComaImg2"
							width={35}
							height={35}
							className="ml-auto w-9 h-auto"
						/>
					</motion.div>

					{/* User stamp */}
					<motion.div
						className="mt-6 lg:mt-0 flex flex-col items-center"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 1, duration: 0.5 }}
					>
						{/* <div className="flex space-x-2 items-center justify-center">
							{testimonials.map((testimonial, index) => (
								<motion.div
									key={index}
									className={`cursor-pointer transition-all duration-300 ${
										currentTestimonial === index
											? "scale-110"
											: "opacity-50 hover:opacity-75"
									}`}
									onClick={() => setCurrentTestimonial(index)}
									whileHover={{ scale: 1.1 }}
									whileTap={{ scale: 0.95 }}
								>
									<Avatar className="w-10 h-10 border-2 border-white shadow-md">
										<AvatarImage
											src={testimonial.avatar.src}
											alt={testimonial.name}
										/>
										<AvatarFallback>{testimonial.name[0]}</AvatarFallback>
									</Avatar>
								</motion.div>
							))}
						</div> */}

						<motion.div
							className="mt-4 text-center"
							key={currentTestimonial}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							transition={{ duration: 0.3 }}
						>
							<h4 className="font-bold text-lg text-gray-900">
								{testimonials[currentTestimonial].name}
							</h4>
							<p className="text-sm text-gray-300">
								{testimonials[currentTestimonial].position}
							</p>
						</motion.div>
					</motion.div>
				</div>
			</motion.div>

			{/* Desktop floating images */}
			<div className="hidden lg:block">
				{floatingImages.map((img, index) => (
					<motion.div
						key={img.alt}
						className={img.className}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5, delay: index * 0.1 }}
						custom={img.custom}
						variants={floatingImageVariants}
						whileInView="animate"
						viewport={{ once: false }}
					>
						<Image
							src={img.src}
							alt={img.alt}
							layout="responsive"
							width={100}
							height={100}
							className="rounded-full hover:shadow-lg transition-shadow duration-300"
						/>
					</motion.div>
				))}
			</div>

			{/* Mobile images with overlapping effect */}
			<motion.div
				className="flex justify-center items-center w-full lg:hidden -space-x-4"
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 1 }}
				viewport={{ once: true }}
				transition={{ duration: 0.5 }}
			>
				{mobileImages.map((img, index) => (
					<motion.div
						key={`mobile-pic-${index}`}
						initial={{ opacity: 0, y: 20 }}
						animate={{
							opacity: 1,
							y: 0,
							transition: {
								delay: img.delay,
								duration: 0.5,
							},
						}}
						whileHover={{
							y: -10,
							scale: 1.15,
							zIndex: 100,
							transition: { duration: 0.3 },
						}}
					>
						<Avatar className="w-12 h-12 sm:w-16 sm:h-16 border-2 border-white shadow-md">
							<AvatarImage src={img.src.src} alt={img.alt} />
							<AvatarFallback>{img.alt[0]}</AvatarFallback>
						</Avatar>
					</motion.div>
				))}
			</motion.div>
		</section>
	);
};

export default Testimonials;
