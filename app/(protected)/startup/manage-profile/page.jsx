// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import BasicDetailsCard from "@/components/Shared/Profile/BasicDetailsCard.jsx";
// import BioCard from "@/components/Shared/Profile/BioCard.jsx";
// import EducationExperienceCard from "@/components/Shared/Profile/EducationExperienceCard.jsx";
// import CompanyDetailsCard from "@/components/Shared/Profile/CompanyDetailsCard.jsx";
// import ConnectionsCard from "@/components/Shared/Profile/ConnectionsCard.jsx";
// import PostsCard from "@/components/Shared/Profile/PostsCard.jsx";
// import MilestonesCard from "@/components/Shared/Profile/MilestonesCard.jsx";

// const containerVariants = {
// 	hidden: { opacity: 0 },
// 	visible: {
// 		opacity: 1,
// 		transition: {
// 			staggerChildren: 0.1,
// 		},
// 	},
// };

// const cardVariants = {
// 	hidden: { opacity: 0, y: 20 },
// 	visible: { opacity: 1, y: 0 },
// };

// export default function ProfilePage() {
// 	const [user, setUser] = useState({
// 		id: "1",
// 		name: "Nitin Kumar",
// 		username: "nitin.kumar",
// 		designation: "Full Stack Developer of Capital Hub",
// 		connections: 5,
// 		avatar:
// 			"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
// 		bio: "Full Stack Developer | MERN Stack | B.Tech @ DTU",
// 		isFounder: true,
// 		email: "nitin@capitalhub.com",
// 	});

// 	const [company, setCompany] = useState({
// 		name: "Capital Hub",
// 		location: "Bengaluru",
// 		foundedYear: "2022",
// 		lastFunding: "Jan 2023",
// 		stage: "Minimum Viable Product(MVP)",
// 		sector: "B2B",
// 		description:
// 			"Welcome to Capital HUB, where our mission is to empower millions of aspiring Indian entrepreneurs in building successful startups.",
// 		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
// 		socialLinks: {
// 			website: "https://capitalhub.com",
// 			linkedin: "https://linkedin.com/company/capitalhub",
// 			twitter: "https://twitter.com/capitalhub",
// 		},
// 	});

// 	return (
// 		<div className="min-h-screen p-8">
// 			<motion.div
// 				variants={containerVariants}
// 				initial="hidden"
// 				animate="visible"
// 				className="grid grid-cols-1 lg:grid-cols-3 gap-6"
// 			>
// 				{/* Left Column */}
// 				<div className="lg:col-span-2 space-y-6">
// 					<motion.div variants={cardVariants}>
// 						<BasicDetailsCard user={user} setUser={setUser} />
// 					</motion.div>

// 					<motion.div variants={cardVariants}>
// 						<BioCard user={user} setUser={setUser} />
// 					</motion.div>

// 					<motion.div variants={cardVariants}>
// 						<EducationExperienceCard />
// 					</motion.div>

// 					<motion.div variants={cardVariants}>
// 						<CompanyDetailsCard
// 							company={company}
// 							setCompany={setCompany}
// 							canEdit={user.isFounder}
// 						/>
// 					</motion.div>

// 					<motion.div variants={cardVariants}>
// 						<PostsCard userId={user.id} />
// 					</motion.div>
// 				</div>

// 				{/* Right Column */}
// 				<div className="space-y-6">
// 					<motion.div variants={cardVariants}>
// 						<ConnectionsCard />
// 					</motion.div>

// 					<motion.div variants={cardVariants}>
// 						<MilestonesCard user={user} company={company} />
// 					</motion.div>
// 				</div>
// 			</motion.div>
// 		</div>
// 	);
// }

import React from "react";
import ManageProfile from "@/components/Shared/ManageProfile/ManageProfile";

const ManageProfilePage = () => {
	return (
		<>
			<ManageProfile />
		</>
	);
};

export default ManageProfilePage;
