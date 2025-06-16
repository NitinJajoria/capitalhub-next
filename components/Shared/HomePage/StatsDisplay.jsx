import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useCurrentSection } from "@/hooks/useCurrentSection.js";

const StatsDisplay = ({ stats = [] }) => {
	const { currentSection, highlightColor } = useCurrentSection();
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.3 });

	// Default stats if none provided
	const defaultStats = [
		{
			value: 210,
			label: "Profile Viewers",
			period: "Past 18 days",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="h-4 w-4 text-gray-400"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
			),
		},
		{
			value: 74,
			label: "Request's",
			period: "Past 05 days",
			icon: (
				<svg
					xmlns="http://www.w3.org/2000/svg"
					className="h-4 w-4 text-gray-400"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
					/>
				</svg>
			),
		},
	];

	const displayStats = stats.length > 0 ? stats : defaultStats;

	// Counter animation
	const CounterAnimation = ({ value, duration = 2 }) => {
		const counterRef = useRef(null);
		const counterIsInView = useInView(counterRef, { once: true });

		const variants = {
			hidden: { opacity: 0 },
			visible: {
				opacity: 1,
				transition: { duration: 0.5 },
			},
		};

		return (
			<motion.span
				ref={counterRef}
				initial="hidden"
				animate={counterIsInView ? "visible" : "hidden"}
				variants={variants}
				className={`text-5xl md:text-6xl font-bold text-${highlightColor}-500`}
			>
				{counterIsInView ? (
					<Counter from={0} to={value} duration={duration} />
				) : (
					0
				)}
			</motion.span>
		);
	};

	// Counter component
	const Counter = ({ from, to, duration }) => {
		const nodeRef = useRef(null);

		const variants = {
			initial: { opacity: 0, y: 20 },
			animate: {
				opacity: 1,
				y: 0,
				transition: { duration: 0.5 },
			},
		};

		return (
			<motion.span
				ref={nodeRef}
				initial="initial"
				animate="animate"
				variants={variants}
			>
				{to}
			</motion.span>
		);
	};

	// Card container animation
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

	// Individual stat card animation
	const cardVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.6, ease: "easeOut" },
		},
	};

	return (
		<div className="py-4 bg-[var(--background-tertiary)] rounded-2xl" ref={ref}>
			<div className="container mx-auto px-4">
				<motion.div
					className="grid grid-cols-1 md:grid-cols-2  gap-6"
					initial="hidden"
					animate={isInView ? "visible" : "hidden"}
					variants={containerVariants}
				>
					{displayStats.map((stat, index) => (
						<motion.div
							key={index}
							className="bg-[var(--background-primary)] rounded-2xl p-6 relative overflow-hidden"
							variants={cardVariants}
							whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
						>
							{/* Subtle background glow */}
							<div
								className={`absolute inset-0 bg-gradient-to-br from-${highlightColor}-500/5 to-transparent rounded-2xl`}
							/>

							<div className="relative z-10">
								<CounterAnimation value={stat.value} />

								<h3 className="text-white font-medium mt-2">{stat.label}</h3>

								<div className="flex items-center mt-1 text-sm text-gray-400">
									{stat.icon}
									<span className="ml-1">{stat.period}</span>
								</div>
							</div>
						</motion.div>
					))}
				</motion.div>
			</div>
		</div>
	);
};

export default StatsDisplay;
