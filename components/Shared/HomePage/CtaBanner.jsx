import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const CtaBanner = ({
	title = "Discover your dream Company with Capital HUB",
	description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
	buttonText = "Explore Company",
	buttonAction = () => {},
	darkMode = true,
}) => {
	const bannerRef = useRef(null);
	const isInView = useInView(bannerRef, { once: true, amount: 0.3 });
	const { currentSection, highlightColor } = useCurrentSection();

	// Main container animation
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				delayChildren: 0.3,
				staggerChildren: 0.2,
			},
		},
	};

	// Text animations
	const textVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.6, ease: "easeOut" },
		},
	};

	// Button animation
	const buttonVariants = {
		hidden: { opacity: 0, scale: 0.9 },
		visible: {
			opacity: 1,
			scale: 1,
			transition: { duration: 0.2, ease: "easeOut" },
		},
		hover: {
			scale: 1.05,
			transition: { duration: 0.2 },
		},
		tap: {
			scale: 0.95,
			transition: { duration: 0.1 },
		},
	};

	// Illustration animation
	const illustrationVariants = {
		hidden: { opacity: 0, x: 50 },
		visible: {
			opacity: 1,
			x: 0,
			transition: { duration: 0.8, ease: "easeOut", delay: 0.5 },
		},
	};

	// Dot pagination animation
	const dotVariants = {
		hidden: { opacity: 0 },
		visible: (custom) => ({
			opacity: 1,
			transition: { delay: 0.7 + custom * 0.1 },
		}),
	};

	return (
		<div
			ref={bannerRef}
			className={`py-8 rounded-3xl overflow-hidden relative ${
				darkMode ? "bg-gray-900" : "bg-white"
			}`}
		>
			<motion.div
				className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between"
				initial="hidden"
				animate={isInView ? "visible" : "hidden"}
				variants={containerVariants}
			>
				{/* Text content */}
				<div className="w-full md:w-2/3 mb-8 md:mb-0">
					<motion.h2
						className={`text-2xl md:text-3xl font-bold mb-3 ${
							darkMode ? "text-white" : "text-gray-800"
						}`}
						variants={textVariants}
					>
						{title}
					</motion.h2>

					<motion.p
						className={`text-sm md:text-base mb-6 ${
							darkMode ? "text-gray-400" : "text-gray-600"
						}`}
						variants={textVariants}
					>
						{description}
					</motion.p>

					<motion.div
						variants={buttonVariants}
						whileHover="hover"
						whileTap="tap"
						className="w-fit"
					>
						<Button
							className={`w-fit bg-${highlightColor}-500 hover:bg-${highlightColor}-600 text-white rounded-full px-6 cursor-pointer`}
							onClick={buttonAction}
						>
							{buttonText}
						</Button>
					</motion.div>
				</div>

				{/* Illustration */}
				<motion.div
					className="w-full md:w-1/3 flex justify-center md:justify-end relative"
					variants={illustrationVariants}
				>
					<div className="relative">
						<div className="absolute -top-10 -left-6">
							<motion.div
								className="w-16 h-16 flex items-center justify-center"
								animate={{
									y: [0, -10, 0],
									rotate: [0, 5, 0],
								}}
								transition={{
									duration: 4,
									repeat: Infinity,
									repeatType: "reverse",
								}}
							>
								<div className="relative w-8 h-8">
									<div className="absolute inset-0 bg-yellow-400 rounded-full opacity-20 animate-ping" />
									<div className="absolute inset-0 bg-yellow-400 rounded-full" />
									<div className="absolute inset-1 bg-yellow-300 rounded-full" />
								</div>
							</motion.div>
						</div>

						<div className="flex items-end gap-4">
							<motion.div
								animate={{
									y: [0, -15, 0],
								}}
								transition={{
									duration: 5,
									repeat: Infinity,
									repeatType: "reverse",
								}}
								className="relative"
							>
								<div className="w-20 h-32 bg-blue-600 rounded-xl overflow-hidden relative">
									<div className="absolute inset-x-0 top-0 h-10 bg-blue-500" />
									<div className="absolute inset-0 flex items-center justify-center">
										<div className="w-12 h-12 rounded-full bg-blue-300"></div>
									</div>
									<div className="absolute inset-x-4 bottom-3 h-3 bg-blue-500 rounded-full" />
								</div>
								<div className="w-4 h-4 absolute -top-2 -right-2 bg-yellow-400 rounded-full" />
							</motion.div>

							<motion.div
								animate={{
									y: [0, -8, 0],
								}}
								transition={{
									duration: 4,
									delay: 0.5,
									repeat: Infinity,
									repeatType: "reverse",
								}}
								className="relative"
							>
								<div className="w-20 h-24 bg-pink-600 rounded-xl overflow-hidden">
									<div className="absolute inset-x-0 top-0 h-8 bg-pink-500" />
									<div className="absolute inset-0 flex items-center justify-center">
										<div className="w-10 h-10 rounded-full bg-pink-300"></div>
									</div>
									<div className="absolute inset-x-4 bottom-3 h-2 bg-pink-500 rounded-full" />
								</div>
								<div className="w-3 h-3 absolute -bottom-1 -left-1 bg-green-400 rounded-full" />
							</motion.div>
						</div>
					</div>
				</motion.div>

				{/* Pagination dots */}
				<div className="absolute bottom-6 right-6 flex space-x-1">
					{[0, 1, 2].map((i) => (
						<motion.div
							key={i}
							custom={i}
							variants={dotVariants}
							className={`w-2 h-2 rounded-full ${
								i === 0 ? `bg-${highlightColor}-500` : "bg-gray-600"
							}`}
						/>
					))}
				</div>
			</motion.div>

			{/* Subtle background effect */}
			<div className="absolute inset-0 pointer-events-none">
				<div className="absolute -right-24 -top-24 w-64 h-64 bg-orange-500 opacity-5 rounded-full" />
				<div className="absolute -left-20 -bottom-20 w-56 h-56 bg-blue-500 opacity-5 rounded-full" />
			</div>
		</div>
	);
};

export default CtaBanner;
