import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import CM_Pic from "@/public/Images/websiteImages/Client-Management.png";
import "./ClientManagement.scss";

const clientManagementData = [
	{
		title: "Client Management",
		description:
			"Elevate client interactions with our user-friendly management tools.",
		isPrimary: true,
	},
	{
		title: "Create Community",
		description:
			"Elevate client interactions with our user-friendly management tools.",
		isPrimary: false,
	},
	{
		title: "Investor management",
		description:
			"Elevate client interactions with our user-friendly management tools.",
		isPrimary: false,
	},
	{
		title: "Growthive for Mentors",
		description:
			"Elevate client interactions with our user-friendly management tools.",
		isPrimary: false,
	},
];

const ClientManagement = () => {
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				delayChildren: 0.2,
				staggerChildren: 0.1,
			},
		},
	};

	const cardVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.5,
			},
		},
		hover: {
			scale: 1.03,
			transition: { duration: 0.2 },
		},
	};

	return (
		<motion.div
			className="ClientManagement w-full p-8 flex flex-col justify-center items-center gap-6"
			initial="hidden"
			animate="visible"
			variants={containerVariants}
		>
			<div className="ClientManagement-container w-full flex flex-col md:flex-row justify-center items-center pl-4 gap-8">
				<motion.div
					className="w-[90%] md:w-[60%] flex flex-col gap-3 justify-center"
					variants={containerVariants}
				>
					{clientManagementData.map((item, index) => (
						<motion.div key={index} variants={cardVariants} whileHover="hover">
							<Card
								className={`
                  ${item.isPrimary ? "bg-[#ff973e45]" : "bg-white/10"}
                  text-white p-4 rounded-xl
                  shadow-xl hover:shadow-2xl
                  transition-shadow duration-300
									border-none
                `}
							>
								<CardHeader className="p-0 pb-2">
									<CardTitle className="text-2xl font-semibold">
										{item.title}
									</CardTitle>
								</CardHeader>
								<CardContent className="p-0">
									<p className="text-lg font-light">{item.description}</p>
								</CardContent>
							</Card>
						</motion.div>
					))}
				</motion.div>

				<motion.div
					className="w-[90%] md:w-[40%] md:max-w-[460px]"
					variants={cardVariants}
					whileHover="hover"
				>
					<Card
						className="
              text-white 
              p-5 flex flex-col items-center gap-3
							shadow-xl hover:shadow-2xl transition-shadow duration-300
							border-none custom-dp-shadow
            "
					>
						<motion.div
							initial={{ scale: 1 }}
							whileHover={{ scale: 1.05 }}
							transition={{ duration: 0.3 }}
						>
							<Image
								src={CM_Pic}
								alt="Client Management"
								className="w-[200px] h-[200px] object-cover rounded-lg"
							/>
						</motion.div>
						<h2 className="text-4xl font-semibold text-center">
							Client Management
						</h2>
						<p className="text-lg text-white/60 text-center">
							Elevate client interactions with our user-friendly management
							tools. From simplified payment and workflow tracking to effortless
							invoice creation and smooth payment processing, our platform
							ensures a seamless experience.
						</p>
					</Card>
				</motion.div>
			</div>

			<motion.div variants={cardVariants} whileHover={{ scale: 1.1 }}>
				<Button
					variant="outline"
					className="
            w-[150px] 
            bg-gradient-to-r 
            from-[rgba(136,36,5,0.4)] 
            via-black 
            to-[rgba(0,116,221,0.4)] 
            text-white 
            hover:scale-105 
            transition-transform
            shadow-lg hover:shadow-xl 
						rounded-full
          "
				>
					View all
				</Button>
			</motion.div>
		</motion.div>
	);
};

export default ClientManagement;
