"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import CountUp from "react-countup";
import { Badge } from "@/components/ui/badge";
import TrustedUsers from "@/components/Shared/TrustedUsers";
import CustomButton from "@/components/Shared/CustomButton";
import AnimatedHeroBackground from "@/components/Shared/AnimatedHeroBackground";

export default function HeroSection() {
	const controls = useAnimation();
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true });

	const [startAnimation, setStartAnimation] = useState(false);
	useEffect(() => {
		setStartAnimation(true);
	}, []);

	useEffect(() => {
		if (isInView) {
			controls.start("visible");
		}
	}, [controls, isInView]);

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
			},
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: {
				duration: 0.8,
				ease: [0.22, 1, 0.36, 1],
			},
		},
	};

	return (
		<section className="relative flex flex-col items-center justify-center py-24 pb-20 overflow-hidden">
			{/* Animated background */}
			<AnimatedHeroBackground />
			<div className="absolute inset-0 bg-black/40 -z-10" />
			<div className="w-full h-full bg-gradient absolute bottom-0 left-0 -z-10" />

			{/* Trusted by users */}
			<TrustedUsers
				className="mb-8"
				countColor="text-orange-500"
				animationDelay={0.1}
			/>

			<motion.div
				ref={ref}
				variants={containerVariants}
				initial="hidden"
				animate={controls}
				className="relative z-10 text-center px-4"
			>
				{/* Main heading */}
				<motion.h1
					variants={itemVariants}
					className="text-5xl md:text-7xl font-bold mb-6"
				>
					Reach{" "}
					<span className="text-orange-500 inline-block relative">
						1000+
						<motion.span
							className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full"
							animate={{
								scale: [1, 1.5, 1],
								opacity: [1, 0.5, 1],
							}}
							transition={{
								duration: 2,
								repeat: Number.POSITIVE_INFINITY,
								repeatType: "loop",
							}}
						></motion.span>
					</span>{" "}
					Investors in a
					<br />
					Single Click
				</motion.h1>

				<motion.p
					variants={itemVariants}
					className="text-lg text-gray-300 max-w-3xl mx-auto mb-8"
				>
					Struggling to raise funds for your startup? Capital HUB makes it
					simple and fast! With 1000+ Angel Investors and 250+ VCs on our
					platform, you can reach out to the right investors in just a few
					clicks.
				</motion.p>

				<motion.div variants={itemVariants} className="mb-12">
					<p className="flex items-center justify-center text-lg mb-6">
						<span className="mr-2">👉</span> Start your fundraising journey
						today — build your One Link, find the right investors, and launch
						your campaign with ease!
					</p>
				</motion.div>

				<motion.h2
					variants={itemVariants}
					className="text-2xl md:text-3xl font-bold mb-6"
				>
					Join 1000+ Startups Already Raising Funds
				</motion.h2>

				<motion.div
					variants={itemVariants}
					className="flex flex-wrap justify-center gap-3 mb-10"
				>
					<Badge
						variant="outline"
						className="py-2 px-4 text-sm bg-black/50 border-gray-800 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/30"
					>
						Startups :
						<CountUp
							className="ml-2"
							start={startAnimation ? 0 : null}
							end={1000}
							duration={2}
						/>
						+
					</Badge>
					<Badge
						variant="outline"
						className="py-2 px-4 text-sm bg-black/50 border-gray-800 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/30"
					>
						Angels Investors :
						<CountUp
							className="ml-2"
							start={startAnimation ? 0 : null}
							end={2000}
							duration={2}
						/>
						+
					</Badge>
					<Badge
						variant="outline"
						className="py-2 px-4 text-sm bg-black/50 border-gray-800 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/30"
					>
						VCs:
						<CountUp
							className="ml-2"
							start={startAnimation ? 0 : null}
							end={250}
							duration={2}
						/>
						+
					</Badge>
					<Badge
						variant="outline"
						className="py-2 px-4 text-sm bg-black/50 border-gray-800 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/30"
					>
						Syndicates:
						<CountUp
							className="ml-2"
							start={startAnimation ? 0 : null}
							end={20}
							duration={2}
						/>
						+
					</Badge>
				</motion.div>

				<motion.div className="flex justify-center">
					<CustomButton label="Get Started" background="bg-black/50" />
				</motion.div>
			</motion.div>
		</section>
	);
}
