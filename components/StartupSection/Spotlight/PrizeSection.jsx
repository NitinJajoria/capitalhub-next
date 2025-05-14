"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import FirstPlace from "@/public/Images/Startup-Spotlight/firstPlace.png";
import SecondPlace from "@/public/Images/Startup-Spotlight/secondPlace.png";
import ThirdPlace from "@/public/Images/Startup-Spotlight/thirdPlace.png";

export default function PrizeSection() {
	const prizes = [
		{ rank: 2, amount: "RS. 10,000", image: SecondPlace },
		{ rank: 1, amount: "RS. 15,000", image: FirstPlace },
		{ rank: 3, amount: "RS 5,000", image: ThirdPlace },
	];

	return (
		<>
			<motion.div
				className="grid grid-cols-3 gap-6 my-8 mb-12 md:mb-8"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.5, delay: 0.2 }}
			>
				{prizes.map((prize) => {
					// Set vertical offset using y property of framer-motion
					let yOffset = 0;
					if (prize.rank === 1) yOffset = -15;
					else if (prize.rank === 2) yOffset = 15;
					else if (prize.rank === 3) yOffset = 25;

					return (
						<motion.div
							key={prize.rank}
							className="flex flex-col items-center"
							initial={{ scale: 0.9, opacity: 0, y: 0 }}
							animate={{ scale: 1, opacity: 1, y: yOffset }}
							transition={{
								duration: 0.5,
								delay: 0.3 + (prize.rank === 1 ? 0.2 : 0),
							}}
						>
							<div className="relative">
								<Image src={prize.image} alt="Prize" width={100} height={100} />
							</div>
							<div className="mt-4 text-center">
								<p className="text-gray-300 mb-1">Best of the Month</p>
								<h3 className="text-base md:text-3xl font-bold">
									{prize.amount}
								</h3>
							</div>
						</motion.div>
					);
				})}
			</motion.div>

			<motion.h3
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{}}
				className="text-center text-base md:text-lg font-bold"
			>
				Next Top Projects Win Rs. 1,000 Each
			</motion.h3>
		</>
	);
}
