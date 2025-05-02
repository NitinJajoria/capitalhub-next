"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const itemVariant = {
	hidden: { opacity: 0, y: 20 },
	show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function StepCard({
	className,
	stepNumber,
	title,
	description,
	image,
	imageAlt,
	children,
	actionButton,
	imagePosition = "right", // "right", "top", "full"
	customContent,
}) {
	return (
		<motion.div
			variants={itemVariant}
			className={`relative bg-[#111111]/30 backdrop-blur-sm border border-gray-800 rounded-xl p-8 mb-8 ${className}`}
		>
			{/* Step indicator */}
			<motion.div
				className="absolute -top-4 left-1/2 transform -translate-x-1/2"
				initial={{ opacity: 0, y: -10 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
			>
				<div className="bg-[#FF5A00] text-white text-sm font-semibold px-4 py-1 rounded-full">
					Step {stepNumber}
				</div>
			</motion.div>

			{/* Colored dots */}
			{/* <div className="colored-dots flex gap-1 mb-6 mt-4">
				<span className="h-3 w-3 rounded-full bg-red-500"></span>
				<span className="h-3 w-3 rounded-full bg-yellow-500"></span>
				<span className="h-3 w-3 rounded-full bg-green-500"></span>
			</div> */}

			{/* Layout based on imagePosition */}
			{imagePosition === "right" && !customContent && (
				<div className="flex flex-col md:flex-row gap-6">
					<div className="w-full md:w-3/5 flex flex-col justify-center">
						<h2 className="text-2xl font-bold text-[#FFCDA1] mb-4">{title}</h2>
						<p className="text-gray-300 mb-6">{description}</p>
					</div>
					{image && (
						<div className="w-full md:w-2/5">
							<div className="rounded-lg p-2 overflow-hidden">
								<Image
									src={image}
									alt={imageAlt || title}
									width={150}
									height={150}
									className="w-full h-auto mx-auto"
								/>
							</div>
						</div>
					)}
				</div>
			)}

			{imagePosition === "top" && !customContent && (
				<>
					<h2 className="text-2xl font-bold text-[#FFCDA1] mb-4">{title}</h2>
					<p className="text-gray-300 mb-6">{description}</p>
					{image && (
						<div className="mt-4 rounded-lg overflow-hidden">
							<Image
								src={image}
								alt={imageAlt || title}
								width={500}
								height={300}
								className="w-full h-auto"
							/>
						</div>
					)}
					{children}
				</>
			)}

			{imagePosition === "full" && !customContent && (
				<>
					<h2 className="text-2xl font-bold text-[#FFCDA1] mb-4">{title}</h2>
					<p className="text-gray-300 mb-6">{description}</p>
					{image && (
						<div className="mt-4 rounded-lg overflow-hidden">
							<Image
								src={image}
								alt={imageAlt || title}
								width={500}
								height={300}
								className="w-full"
							/>
						</div>
					)}
					{children}
				</>
			)}

			{/* For custom layouts */}
			{customContent && customContent}
		</motion.div>
	);
}
