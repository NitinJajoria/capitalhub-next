// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import infinity from "../../../public/Images/websiteImages/infinity.png";
// import rocket from "../../../public/Images/websiteImages/rocket.png";
// import piggybank from "../../../public/Images/websiteImages/piggybank.png";
// import caplogo from "../../../public/Images/websiteImages/caplogo.png";
// import videocard from "../../../public/Images/websiteImages/video-card.png";
// import "./heroSection.scss";

// const HeroSection = () => {
//   const [isPlaying, setIsPlaying] = useState(false);

//   return (
//     <div className="heroSection-container">
//       {/* Personal Assistant Section */}
//       <div className="heroSection-personal-assistant">
//         <Image
//           className="heroSection-personal-assistant-img"
//           src={infinity}
//           alt="Infinity Icon"
//           priority
//         />
//         <div className="heroSection-personal-assistant-btn">
//           Loop Your Personal Assistant
//         </div>
//       </div>

//       {/* Title & Description */}
//       <div className="heroSection-container-title">
//         Fund your next big idea into a <br /> Startup now!
//       </div>
//       <div className="heroSection-container-description">
//         Welcome to The Capital Hub, our integrated platform where investors,
//         startups, and professionals come together to unlock new opportunities
//         and build meaningful connections. Whether you're seeking investment
//         opportunities, looking to fund your startup, or eager to expand your
//         network, our platform offers the perfect ecosystem to fulfill your goals.
//       </div>

//       {/* Cards Section */}
//       <div className="heroSection-container-cards">
//         {/* Startup Card */}
//         <div className="heroSection-container-cards-card">
// 		  <Image src={rocket} alt="Startup Icon" width={86} height={87} />
//           <div className="heroSection-container-cards-card-title">Startup</div>
//           <div className="heroSection-container-cards-card-description">
//             An anonymous description of your startup to get the investor interested.
//           </div>
//           <div className="heroSection-container-cards-card-tags">
//             {["EdTech", "Rs. 10 Cr Revenue", "150k", "2.2 Years Old"].map((tag, index) => (
//               <div key={index} className="heroSection-container-cards-card-tags-tag">
//                 {tag}
//               </div>
//             ))}
//           </div>
//           <div className="heroSection-container-cards-card-button">Start Up</div>
//         </div>

//         {/* Register Now Card */}
//         <div className="heroSection-container-cards-img-card">
//           <div className="heroSection-container-cards-img-card-title">
//             Register now as
//           </div>
//           <Image src={caplogo} alt="Capital Hub Logo" />
//         </div>

//         {/* Investor Card */}
//         <div className="heroSection-container-cards-card">
//           <Image src={piggybank} alt="Investor Icon" />
//           <div className="heroSection-container-cards-card-title">Investor</div>
//           <div className="heroSection-container-cards-card-description">
//             Define your guardrails and create mandates to discover the right companies.
//           </div>
//           <div className="heroSection-container-cards-card-tags">
//             {["EdTech", "Rs. 10 Cr Revenue", "150k", "2.2 Years Old"].map((tag, index) => (
//               <div key={index} className="heroSection-container-cards-card-tags-tag">
//                 {tag}
//               </div>
//             ))}
//           </div>
//           <div className="heroSection-container-cards-card-button">Investor</div>
//         </div>
//       </div>

//       {/* Active Buyers Section */}
//       <p className="heroSection-container-active-buyers-text">
//         Join the largest network of active buyers
//       </p>
//       <div className="heroSection-container-tagbar">
//         {["Coinbase", "COINIGY", "COINIGY", "Kraken", "BINANCE", "Collective"].map((company, index) => (
//           <span key={index}>{company}</span>
//         ))}
//       </div>

//       {/* Who Are We Section */}
//       <div className="heroSection-container-who-are-we">
//         <div className="heroSection-container-who-are-we-title">
//           Who Are <span>We</span>?
//         </div>
//         <div className="heroSection-container-who-are-we-description">
//           The Capital Hub team comprises exceptional individuals with diverse expertise,
//           spanning investment banking, startup management, software development, advisory
//           services, and more. Our collective dedication is aimed at empowering startups
//           to flourish and thrive in today's dynamic market. Together, we are committed to
//           providing the guidance and support needed for your startup to reach new heights of success.
//         </div>
//       </div>

//       {/* Video Section */}
//       <div className="heroSection-container-video">
//         {!isPlaying ? (
//           <div className="heroSection-container-video-thumbnail" onClick={() => setIsPlaying(true)}>
//             <Image
//               className="heroSection-container-video-img"
//               src={videocard}
//               alt="Video Thumbnail"
//             />
//             <div className="heroSection-container-video-overlay">
//               <motion.div
//                 className="heroSection-container-video-play"
//                 initial={{ scale: 1 }}
//                 animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
//                 transition={{ repeat: Infinity, duration: 1.5 }}
//               >
//                 <svg
//                   className="w-10 h-10 text-white"
//                   fill="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M8 5v14l11-7z" />
//                 </svg>
//               </motion.div>
//             </div>
//           </div>
//         ) : (
//           <iframe
//             className="heroSection-container-video-iframe"
//             src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
//             title="Video Player"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//           ></iframe>
//         )}
//       </div>
//     </div>
//   );
// };

// export default HeroSection;

"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import infinity from "../../../public/Images/websiteImages/infinity.png";
import rocket from "../../../public/Images/websiteImages/rocket.png";
import piggybank from "../../../public/Images/websiteImages/piggybank.png";
import caplogo from "../../../public/Images/websiteImages/caplogo.png";
import videocard from "../../../public/Images/websiteImages/video-card.png";

const HeroSection = () => {
	const [isPlaying, setIsPlaying] = useState(false);

	return (
		<div
			className="flex flex-col items-center justify-center w-full min-h-screen bg-cover bg-center bg-no-repeat"
			style={{
				backgroundImage: `url(${"/Images/websiteImages/hero-bg1.png"})`,
			}}
		>
			{/* Personal Assistant Section */}
			<div className="flex flex-col items-center justify-center gap-4 mt-20 mb-8">
				<Image
					className="w-24 h-auto"
					src={infinity}
					alt="Infinity Icon"
					// priority
				/>
				<Button
					variant="secondary"
					className="bg-gradient-to-r from-blue-500/40 to-red-500/40 hover:scale-105 transition-transform rounded-full"
				>
					Loop Your Personal Assistant
				</Button>
			</div>

			{/* Title & Description */}
			<h1 className="text-4xl md:text-6xl font-bold text-white text-center mb-4">
				Fund your next big idea into a <br /> Startup now!
			</h1>
			<p className="text-white/70 text-center max-w-4xl px-4 mb-8">
				Welcome to The Capital Hub, our integrated platform where investors,
				startups, and professionals come together to unlock new opportunities
				and build meaningful connections. Whether you're seeking investment
				opportunities, looking to fund your startup, or eager to expand your
				network, our platform offers the perfect ecosystem to fulfill your
				goals.
			</p>

			{/* Cards Section */}
			<div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-8 py-8">
				{/* Startup Card */}
				<Card className="w-full max-w-sm bg-gradient-to-br from-[#0e0c15] to-transparent hover:scale-105 transition-transform">
					<CardContent className="p-6 space-y-4">
						<Image
							src={rocket}
							alt="Startup Icon"
							width={85}
							height={85}
							className="w-16 h-16"
						/>
						<CardTitle className="text-2xl text-white">Startup</CardTitle>
						<p className="text-white/60 text-sm">
							An anonymous description of your startup to get the investor
							interested.
						</p>
						<div className="flex flex-wrap gap-2">
							{["EdTech", "Rs. 10 Cr Revenue", "150k", "2.2 Years Old"].map(
								(tag) => (
									<Badge key={tag} variant="secondary">
										{tag}
									</Badge>
								)
							)}
						</div>
						<Button className="text-white w-full bg-gradient-to-r from-orange-500/40 via-black to-blue-500/40 hover:scale-105 transition-transform rounded-full">
							Start Up
						</Button>
					</CardContent>
				</Card>

				{/* Register Now Card */}
				<Card className="w-full max-w-sm flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0e0c15] to-transparent">
					<div className="text-2xl text-white mb-4">Register now as</div>
					<Image
						src={caplogo}
						alt="Capital Hub Logo"
						width={80}
						height={80}
						className="w-48 h-auto"
					/>
				</Card>

				{/* Investor Card */}
				<Card className="w-full max-w-sm bg-gradient-to-br from-[#0e0c15] to-transparent hover:scale-105 transition-transform">
					<CardContent className="p-6 space-y-4">
						<Image src={piggybank} alt="Investor Icon" width={86} height={87} />
						<CardTitle className="text-2xl text-white">Investor</CardTitle>
						<p className="text-white/60 text-sm">
							Define your guardrails and create mandates to discover the right
							companies.
						</p>
						<div className="flex flex-wrap gap-2">
							{["EdTech", "Rs. 10 Cr Revenue", "150k", "2.2 Years Old"].map(
								(tag) => (
									<Badge key={tag} variant="secondary">
										{tag}
									</Badge>
								)
							)}
						</div>
						<Button className="text-white w-full bg-gradient-to-r from-orange-500/40 via-black to-blue-500/40 hover:scale-105 transition-transform rounded-full">
							Investor
						</Button>
					</CardContent>
				</Card>
			</div>

			{/* Active Buyers Section */}
			<p className="text-2xl font-semibold text-white text-center mb-4">
				Join the largest network of active buyers
			</p>

			<div className="w-full h-20 bg-white/10 flex items-center justify-around">
				{["Coinbase", "COINIGY", "Kraken", "BINANCE", "Collective"].map(
					(company) => (
						<span key={company} className="text-white/70 text-xl font-semibold">
							{company}
						</span>
					)
				)}
			</div>

			{/* Who Are We Section */}
			<div className="w-full max-w-4xl px-4 py-12 text-center">
				<h2 className="text-4xl font-semibold text-white mb-4">
					Who Are <span className="text-orange-300">We</span>?
				</h2>
				<p className="text-white/60">
					The Capital Hub team comprises exceptional individuals with diverse
					expertise, spanning investment banking, startup management, software
					development, advisory services, and more. Our collective dedication is
					aimed at empowering startups to flourish and thrive in today's dynamic
					market. Together, we are committed to providing the guidance and
					support needed for your startup to reach new heights of success.
				</p>
			</div>

			{/* Video Section */}
			<div className="w-full max-w-2xl px-4 mb-12">
				{!isPlaying ? (
					<div
						className="relative cursor-pointer overflow-hidden rounded-xl"
						onClick={() => setIsPlaying(true)}
					>
						<Image
							src={videocard}
							alt="Video Thumbnail"
							className="w-full rounded-xl shadow-lg"
						/>
						<div className="absolute inset-0 flex items-center justify-center">
							<motion.div
								className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center"
								initial={{ scale: 1 }}
								animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
								transition={{ repeat: Infinity, duration: 1.5 }}
							>
								<svg
									className="w-10 h-10 text-white"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M8 5v14l11-7z" />
								</svg>
							</motion.div>
						</div>
					</div>
				) : (
					<iframe
						className="w-full h-[400px] rounded-xl border-none shadow-lg"
						src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
						title="Video Player"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
					></iframe>
				)}
			</div>
		</div>
	);
};

export default HeroSection;
