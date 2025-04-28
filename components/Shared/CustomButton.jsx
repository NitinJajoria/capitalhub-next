"use client";

import React from "react";
import { motion } from "framer-motion";

const CustomButton = ({ width = "w-full", align, label, background = "bg-neutral-900" }) => {
	return (
		<motion.div
			className={` ${width} perspective-normal`}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.5, duration: 0.8 }}
			whileHover={{ scale: 1.05 }}
		>
			<div className="w-fit mx-auto animate-rotate-border max-w-sm transition-all duration-500 ease-out transform-3d hover:rotate-y-30 rounded-lg cursor-pointer hover:bg-conic/[from_var(--border-angle)] from-[#FFF951] via-[#80FBFF] to-[#FD5901] p-px">
				<motion.button
					className={`px-6 py-3 rounded-lg text-white border border-gray-800 text-center text-xs hover:bg-neutral-900 cursor-pointer ${background}`}
					aria-label={label}
				>
					{label}
				</motion.button>
			</div>
		</motion.div>
	);
};

export default CustomButton;
