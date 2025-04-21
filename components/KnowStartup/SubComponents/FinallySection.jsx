"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import FeatureCard from "./FeatureCard";
import CustomButton from "@/components/CustomButton";

export default function FinallyCard({
	title,
	description,
	image,
	features = [],
	actionButton,
}) {
	return (
		<motion.div
			className="bg-black rounded-2xl p-8"
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.8 }}
		>
			<div className="flex flex-col md:flex-row gap-8 items-center">
				{image && (
					<div className="w-40 h-40 rounded-full overflow-hidden bg-[#111111] p-4 flex items-center justify-center">
						<Image
							src={image}
							alt={title}
							width={150}
							height={150}
							className="w-40 h-40 object-cover"
						/>
					</div>
				)}

				<div className="w-full md:w-2/3">
					<h3 className="text-3xl font-bold mb-4 text-orange-500">{title}</h3>
					<p className="text-gray-300 text-lg">{description}</p>
				</div>
			</div>

			{features.length > 0 && (
				<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
					{features.map((feature, index) => (
						<FeatureCard
							key={index}
							icon={feature.icon}
							title={feature.title}
							description={feature.description}
							index={index}
						/>
					))}
				</div>
			)}

			<div className="mt-10">
				{actionButton && <CustomButton label={actionButton.text} />}
			</div>
		</motion.div>
	);
}
