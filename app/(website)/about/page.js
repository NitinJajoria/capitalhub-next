"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Linkedin } from "lucide-react";
import TeamMemberCard from "@/components/Card/TeamMemberCard/TeamMemberCard";
import { teamMembers, founder } from "@/constants/AboutUs";
import Background_img from "@/public/Images/aboutUs/NewImages/Background-img.png";
import "./AboutUs.scss";

export default function AboutPage() {
	useEffect(() => {
		document.title = "About Us | The Capital Hub";
	}, []);

	const { scrollYProgress } = useScroll();
	const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

	// Animation variants
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.2,
				delayChildren: 0.3,
			},
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 100 },
		},
	};

	return (
		<>
			<div className="min-h-fit flex flex-col about-us-container  pt-10">
				<main className="flex-grow">
					{/* Hero Section */}
					<motion.section
						className="min-h-80 flex item-center justify-center text-center py-12 px-4"
						initial={{ opacity: 0, y: -50 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
					>
						<div className="container mx-auto px-4">
							<h1 className="text-white text-center text-4xl md:text-5xl font-bold mb-6 my-4">
								Helping Millions of Indians build startups
							</h1>
							<p className="text-lg text-gray-300 max-w-6xl mx-auto">
								Welcome to The Capital HUB, where our mission is to empower
								millions of aspiring Indian entrepreneurs in building successful
								startups. Our platform provides a dynamic ecosystem, connecting
								startups with investors and mentors, fostering growth and
								innovation. With a relentless commitment to supporting the
								startup community, we strive to be the driving force behind
								India's entrepreneurial revolution. Join us on this exciting
								journey as we collectively shape a thriving future for the
								Indian startup landscape.
							</p>
						</div>
					</motion.section>

					{/* Our Story Section */}
					<section className="py-8 relative">
						<div className="container mx-auto px-12">
							<motion.div
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true, amount: 0.3 }}
								variants={containerVariants}
								className="mb-12 text-center"
							>
								<motion.h2
									variants={itemVariants}
									className="text-white text-3xl md:text-4xl font-bold mb-2 section-title centered"
								>
									Our Story
								</motion.h2>
							</motion.div>

							<div className="story-timeline">
								<motion.div
									className="timeline-item"
									initial={{ opacity: 0, x: -50 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.6 }}
								>
									{/* <div className="timeline-dot"></div> */}
									<div className="timeline-content">
										<div className="p-6 rounded-lg custom-shadow custom-background">
											<p className="text-gray-300 text-center md:text-left">
												Once upon a time, in the bustling world of startups,
												Pramod embarked on an exciting journey. He found himself
												in the company of passionate founders brimming with
												optimistic ideas. As he delved deeper, he realized that
												building visionary products was only the beginning of
												their adventure. These brilliant minds faced a daunting
												challenge - raising funds!
											</p>
										</div>
									</div>
								</motion.div>

								<motion.div
									className="timeline-item"
									initial={{ opacity: 0, x: 50 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.6, delay: 0.3 }}
								>
									<div className="timeline-dot"></div>
									<div className="timeline-content">
										<div className="p-6 rounded-lg custom-shadow custom-background">
											<p className="text-gray-300 text-center md:text-left">
												In the year 2021, a whopping $42 billion was raised by
												startups in India, and the global funding frenzy reached
												a staggering $621 billion. Yet, a puzzling 30% of these
												funds eluded the grasp of new early-stage startups.
											</p>
										</div>
									</div>
								</motion.div>

								<motion.div
									className="timeline-item"
									initial={{ opacity: 0, x: -50 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.6, delay: 0.6 }}
								>
									{/* <div className="timeline-dot"></div> */}
									<div className="timeline-content">
										<div className="p-6 rounded-lg custom-shadow custom-background">
											<p className="text-gray-300 text-center md:text-left">
												The founders' quest for the perfect Strategic Angel
												Investors became the stuff of legends. They yearned for
												more than just capital; they craved the magic of
												networking and the wisdom of mentorship to turn their
												dreams into realities. That's why we started The Capital
												HUB
											</p>
										</div>
									</div>
								</motion.div>
							</div>
						</div>
						<Image
							src={Background_img}
							alt="Background"
							className="background-image"
						/>
					</section>

					{/* Founding Team Section */}
					<section className="py-8">
						<div className="container mx-auto px-12">
							<motion.div
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true, amount: 0.3 }}
								variants={containerVariants}
								className="mb-12 text-center"
							>
								<motion.h2
									variants={itemVariants}
									className="text-3xl md:text-4xl font-bold mb-2 section-title centered"
								>
									Founding team
								</motion.h2>
							</motion.div>

							<motion.div
								className="founder-section"
								initial={{ opacity: 0, y: 50 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.8 }}
							>
								<div className="flex gap-8 items-center flex-col md:flex-row">
									<TeamMemberCard member={founder} index={0} />

									<div className="founder-bio">
										<p className="text-gray-300 mb-4 text-center md:text-left">
											With an entrepreneurial spirit and a flair for innovation,
											Pramod Badiger, the Founder and CEO of The Capital HUB, is
											a force to be reckoned with. He thrives on structured
											processes but cherishes the beauty of unscripted
											conversations. Pramod prefers informal meetings and keeps
											business updates formal, effortlessly balancing the best
											of both worlds.
										</p>
										<p className="text-gray-300 text-center md:text-left">
											A true believer in diving deep into the details and
											envisioning the future, he is often found crystal ball
											gazing to chart the path ahead. As the silent cheerleader
											and occasional horse whisperer at The Capital HUB, Pramod
											lends his unwavering support to founders, encouraging them
											to build their businesses with conviction and
											individuality. To him, it's not just about offering
											opinions; it's about empowering founders to shape their
											dreams on their terms.
										</p>
									</div>
								</div>
							</motion.div>
						</div>
					</section>

					{/* Meet Our Warriors Section */}
					<section className="py-8 pb-16">
						<div className="container mx-auto px-12">
							<motion.div
								initial="hidden"
								whileInView="visible"
								viewport={{ once: true, amount: 0.3 }}
								variants={containerVariants}
								className="mb-12 text-center"
							>
								<motion.h2
									variants={itemVariants}
									className="text-3xl md:text-4xl font-bold mb-2 section-title centered"
								>
									Meet Our Warriors
								</motion.h2>
							</motion.div>

							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
								{teamMembers.map((member, index) => (
									<TeamMemberCard key={index} member={member} index={index} />
								))}
							</div>
						</div>
					</section>
				</main>
			</div>
		</>
	);
}
