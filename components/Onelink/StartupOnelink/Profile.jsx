"use client";

import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Globe,
	Linkedin,
	Twitter,
	Instagram,
	Heart,
	MessageSquare,
	Share,
	Calendar,
	MapPin,
	ChevronDown,
	ChevronUp,
} from "lucide-react";
import profilePic from "@/public/Images/avatars/Avatar1.jpg";

// Utility functions
const formatDate = (dateString) => {
	if (!dateString) return "Present";
	const date = new Date(dateString);
	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
	});
};

const limitWords = (text, limit) => {
	const words = text.split(" ");
	if (words.length <= limit) return text;
	return words.slice(0, limit).join(" ") + "...";
};

// Feature Articles Section Component
function FeatureArticlesSection({ posts }) {
	const [likedPosts, setLikedPosts] = useState({});

	const filteredPosts = posts.slice(0, 4);

	if (filteredPosts.length === 0) return null;

	const handleLike = (postId) => {
		setLikedPosts((prev) => ({
			...prev,
			[postId]: !prev[postId],
		}));
	};

	return (
		<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md">
			<h2 className="text-xl font-semibold mb-4 text-white">
				Feature Articles
			</h2>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{filteredPosts.map((post) => (
					<div
						key={post._id || post.id}
						className="bg-[var(--background-secondary)] rounded-lg overflow-hidden"
					>
						<div className="p-4">
							<p className="text-sm mb-4 text-gray-300">
								{limitWords(
									post.description?.replace(/<[^>]*>/g, "") || "",
									50
								)}
							</p>

							{post.image && (
								<div className="mb-4 bg-[var(--background-secondary)] rounded-md overflow-hidden h-64">
									<img
										src={post.image}
										alt="Post"
										className="h-full w-full object-cover"
									/>
								</div>
							)}

							<div className="flex items-center justify-between text-sm text-gray-400">
								<div className="flex items-center gap-4">
									<button
										className={`flex items-center gap-1 hover:text-red-400 transition-colors ${
											likedPosts[post._id] ? "text-red-500" : ""
										}`}
										onClick={() => handleLike(post._id)}
									>
										<Heart className="h-4 w-4" />
										<span>
											{(post.likes?.length || 0) +
												(likedPosts[post._id] ? 1 : 0)}
										</span>
									</button>

									<button className="flex items-center gap-1 hover:text-blue-400 transition-colors">
										<MessageSquare className="h-4 w-4" />
										<span>{post.comments?.length || 0}</span>
									</button>

									<button className="flex items-center gap-1 hover:text-green-400 transition-colors">
										<Share className="h-4 w-4" />
										<span>{post.resharedCount || 0}</span>
									</button>
								</div>

								<div className="flex items-center">
									<Calendar className="h-4 w-4 mr-1" />
									<span>{formatDate(post.createdAt)}</span>
								</div>
							</div>

							{post.privateDetails && (
								<div className="mt-3 bg-[var(--background-tertiary)] p-3 rounded-md text-sm">
									<h4 className="text-xs font-medium text-gray-400 mb-1">
										Private Details
									</h4>
									<p className="text-gray-300">{post.privateDetails}</p>
								</div>
							)}
						</div>
					</div>
				))}

				{posts.length > 4 && (
					<div className="text-center col-span-full">
						<button className="text-sm text-lime-500 hover:underline">
							View all {posts.length} posts
						</button>
					</div>
				)}
			</div>
		</div>
	);
}

// Experience Section Component
function ExperienceSection({ experience }) {
	const [expandedExperience, setExpandedExperience] = useState(null);
	const [showAllExperiences, setShowAllExperiences] = useState(false);

	const experienceArray = Array.isArray(experience)
		? experience
		: experience
		? [experience]
		: [];
	const displayedExperiences = showAllExperiences
		? experienceArray
		: experienceArray.slice(0, 1);

	const toggleExperience = (index) => {
		setExpandedExperience(expandedExperience === index ? null : index);
	};

	if (experienceArray.length === 0) return null;

	return (
		<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md mb-6">
			<h2 className="text-xl font-semibold mb-4 text-white">Experience</h2>

			<div className="space-y-4">
				{displayedExperiences.map((exp, index) => (
					<div
						key={index}
						className={`rounded-lg overflow-hidden transition-colors ${
							expandedExperience === index
								? "bg-[var(--background-tertiary)]"
								: "bg-[var(--background-secondary)]"
						}`}
					>
						<div
							className="p-4 cursor-pointer flex items-start gap-4 hover:bg-[var(--background-tertiary)] transition-colors"
							onClick={() => toggleExperience(index)}
						>
							<div className="h-12 w-12 rounded-md bg-[var(--background-secondary)] flex items-center justify-center overflow-hidden flex-shrink-0">
								{exp.logo ? (
									<img
										src={exp.logo}
										alt={exp.companyName}
										className="h-full w-full object-contain"
									/>
								) : (
									<div className="h-full w-full bg-lime-500/20 flex items-center justify-center">
										<span className="font-medium text-lime-500">
											{exp.companyName?.charAt(0) || "C"}
										</span>
									</div>
								)}
							</div>

							<div className="flex-1 min-w-0">
								<h3 className="font-medium text-white">{exp.role}</h3>
								<p className="text-sm text-gray-400">{exp.companyName}</p>
								<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400 mt-1">
									<span>
										{formatDate(exp.experienceDuration?.startYear)} -{" "}
										{exp.experienceDuration?.endYear
											? formatDate(exp.experienceDuration.endYear)
											: "Present"}
									</span>
									{exp.location && (
										<span className="flex items-center">
											<MapPin className="h-3 w-3 mr-1" />
											{exp.location}
										</span>
									)}
								</div>
							</div>

							{expandedExperience === index ? (
								<ChevronUp className="h-5 w-5 text-gray-400" />
							) : (
								<ChevronDown className="h-5 w-5 text-gray-400" />
							)}
						</div>

						{expandedExperience === index && exp.description && (
							<div className="px-4 pb-4 pt-0 border-t border-white/20 bg-[var(--background-tertiary)]">
								<p className="text-sm mt-3 text-gray-300">{exp.description}</p>

								{exp.privateDetails && (
									<div className="mt-3 bg-[var(--background-secondary)] p-3 rounded-md">
										<h4 className="text-xs font-medium text-gray-400 mb-1">
											Private Details
										</h4>
										<p className="text-sm text-gray-300">
											{exp.privateDetails}
										</p>
									</div>
								)}
							</div>
						)}
					</div>
				))}

				{experienceArray.length > 1 && (
					<button
						className="flex items-center justify-center w-full py-2 text-sm text-orange-500 hover:text-orange-400 transition-colors"
						onClick={() => setShowAllExperiences(!showAllExperiences)}
					>
						{showAllExperiences ? (
							<ChevronUp className="h-8 w-8 bg-orange-500 text-gray-900 rounded-full p-2" />
						) : (
							<ChevronDown className="h-8 w-8 bg-orange-500 text-gray-900 rounded-full p-2" />
						)}
					</button>
				)}
			</div>
		</div>
	);
}

// Education Section Component
function EducationSection({ education }) {
	const [expandedEducation, setExpandedEducation] = useState(null);
	const [showAllEducation, setShowAllEducation] = useState(false);

	const educationArray = Array.isArray(education)
		? education
		: education
		? [education]
		: [];
	const displayedEducation = showAllEducation
		? educationArray
		: educationArray.slice(0, 1);

	const toggleEducation = (index) => {
		setExpandedEducation(expandedEducation === index ? null : index);
	};

	if (educationArray.length === 0) return null;

	return (
		<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md mb-6">
			<h2 className="text-xl font-semibold mb-4 text-white">Education</h2>

			<div className="space-y-4">
				{displayedEducation.map((edu, index) => (
					<div
						key={index}
						className={`rounded-lg overflow-hidden transition-colors ${
							expandedEducation === index
								? "bg-[var(--background-tertiary)]"
								: "bg-[var(--background-secondary)]"
						}`}
					>
						<div
							className="p-4 cursor-pointer flex items-start gap-4 hover:bg-[var(--background-tertiary)] transition-colors"
							onClick={() => toggleEducation(index)}
						>
							<div className="h-12 w-12 rounded-md bg-[var(--background-tertiary)] flex items-center justify-center overflow-hidden flex-shrink-0">
								{edu.logo ? (
									<img
										src={edu.logo}
										alt={edu.schoolName}
										className="h-full w-full object-cover"
									/>
								) : (
									<div className="h-full w-full bg-lime-500/20 flex items-center justify-center">
										<span className="font-medium text-lime-500">
											{edu.schoolName?.charAt(0) || "U"}
										</span>
									</div>
								)}
							</div>

							<div className="flex-1 min-w-0">
								<h3 className="font-medium text-white">{edu.course}</h3>
								<p className="text-sm text-gray-400">{edu.schoolName}</p>
								<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400 mt-1">
									<span>Graduated {formatDate(edu.passoutYear)}</span>
									{edu.location && (
										<span className="flex items-center">
											<MapPin className="h-3 w-3 mr-1" />
											{edu.location}
										</span>
									)}
								</div>
							</div>

							{expandedEducation === index ? (
								<ChevronUp className="h-5 w-5 text-gray-400" />
							) : (
								<ChevronDown className="h-5 w-5 text-gray-400" />
							)}
						</div>

						{expandedEducation === index && edu.description && (
							<div className="px-4 pb-4 pt-0 border-t border-white/20 bg-[var(--background-tertiary)]">
								<p className="text-sm mt-3 text-gray-300">{edu.description}</p>

								{edu.privateDetails && (
									<div className="mt-3 bg-[var(--background-secondary)] p-3 rounded-md">
										<h4 className="text-xs font-medium text-gray-400 mb-1">
											Private Details
										</h4>
										<p className="text-sm text-gray-300">
											{edu.privateDetails}
										</p>
									</div>
								)}
							</div>
						)}
					</div>
				))}

				{educationArray.length > 1 && (
					<button
						className="flex items-center justify-center w-full py-2 text-sm text-orange-500 hover:text-orange-400 transition-colors"
						onClick={() => setShowAllEducation(!showAllEducation)}
					>
						{showAllEducation ? (
							<ChevronUp className="h-8 w-8 bg-orange-500 text-gray-900 rounded-full p-2" />
						) : (
							<ChevronDown className="h-8 w-8 bg-orange-500 text-gray-900 rounded-full p-2" />
						)}
					</button>
				)}
			</div>
		</div>
	);
}

// Main Profile Component
export default function ProfilePage() {
	// Dummy data
	const posts = [
		{
			_id: "post1",
			description:
				"Just shipped a major feature update for our platform! 🚀 The new dashboard provides real-time analytics and improved user experience. Excited to see how our users respond to these changes.",
			image:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1747831864/TheCapitalHub/posts/images/r7tmvtslpjzvgihtrynj.webp",
			createdAt: "2024-01-10",
			likes: Array(45).fill(null),
			comments: Array(12).fill(null),
			resharedCount: 8,
			privatePost: false,
		},
		{
			_id: "post2",
			description:
				"Reflecting on my journey from mechanical engineering to software development. Sometimes the best career moves are the ones that scare you the most. #CareerChange #TechJourney",
			image:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1747831864/TheCapitalHub/posts/images/r7tmvtslpjzvgihtrynj.webp",
			createdAt: "2024-01-05",
			likes: Array(78).fill(null),
			comments: Array(23).fill(null),
			resharedCount: 15,
			privatePost: false,
		},
		{
			_id: "post3",
			description:
				"Internal team update: Q4 performance exceeded expectations by 120%. Great work everyone! 💪",
			image:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1747831864/TheCapitalHub/posts/images/r7tmvtslpjzvgihtrynj.webp",
			createdAt: "2024-01-01",
			likes: Array(25).fill(null),
			comments: Array(8).fill(null),
			resharedCount: 3,
			privatePost: true,
			privateDetails: "Revenue target: ₹50L, Achieved: ₹60L",
		},
	];

	const recentExperience = [
		{
			role: "Full Stack Developer",
			companyName: "Capital Hub",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1736338633/undefined/startUps/logos/ncfd39hcfwgy2tkdmmwt.webp",
			location: "Remote",
			experienceDuration: {
				startYear: "2024-08-22",
				endYear: null,
			},
			description:
				"Developing and maintaining web applications using React, Node.js, and MongoDB. Led the development of the company's main platform serving 10k+ users.",
			privateDetails:
				"Working closely with the CTO on architecture decisions. Salary: ₹8 LPA",
		},
		{
			role: "MERN Stack Developer Intern",
			companyName: "GeeksforGeeks",
			logo: "https://media.geeksforgeeks.org/gfg-gg-logo.svg",
			location: "Great Noida, India",
			experienceDuration: {
				startYear: "2022-06",
				endYear: "2022-12",
			},
			description:
				"Built responsive web interfaces and REST APIs. Collaborated with senior developers on multiple client projects.",
			privateDetails: "Stipend: ₹25k/month. Received pre-placement offer.",
		},
	];

	const recentEducation = [
		{
			course: "B.Tech Mechanical Engineering",
			schoolName: "Delhi Technological University (DTU)",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1736338636/undefined/startUps/logos/e8kc8ujyaptif0ginqbq.webp",
			location: "Delhi",
			passoutYear: "2021-06",
			description:
				"Graduated with First Class. Active member of the coding club and robotics society.",
			privateDetails:
				"CGPA: 8.2/10. Final year project on IoT-based monitoring systems.",
		},
	];

	return (
		<div className="min-h-screen">
			<div className="p-6 space-y-6">
				{/* Header */}
				<div className="flex justify-between items-center mb-6">
					<h1 className="text-3xl font-bold">Profile</h1>
				</div>

				{/* Main Profile Card */}
				<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md mb-6">
					<div className="flex items-start gap-6">
						<Avatar className="h-32 w-32">
							<AvatarImage src={profilePic.src} alt="Harsh Shah" />
							<AvatarFallback className="bg-lime-500 text-white text-xl">
								HS
							</AvatarFallback>
						</Avatar>
						<div className="flex-1">
							<h2 className="text-2xl font-bold text-white mb-1">Harsh Shah</h2>
							<p className="text-gray-400 mb-1">Company: Fynd</p>
							<p className="text-gray-400 mb-1">Designation: Founder & CEO</p>
							<p className="text-gray-400">Location: Mumbai</p>
						</div>
					</div>
				</div>

				{/* Bio Section */}
				<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md mb-6">
					<h3 className="text-xl font-semibold text-white mb-4">Bio</h3>
					<p className="text-gray-300 leading-relaxed">
						As a Co-Founder at Fynd, I have over 11 years of experience in
						building and investing in large B2B, B2B2C and B2C technology
						enabled businesses. Fynd is a leading online fashion platform that
						connects brands, retailers, and customers through an innovative
						omnichannel model. Fynd has raised over $10 million in funding from
						Google, Venture Catalysts, Kae Capital, and other prominent
						investors.
					</p>
				</div>

				{/* Public Links */}
				<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md mb-6">
					<h3 className="text-xl font-semibold text-white mb-4">
						Public Links
					</h3>
					<div className="flex flex-wrap gap-3">
						<button className="bg-[var(--background-secondary)] text-gray-300 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
							<Globe className="h-4 w-4" />
							Website
						</button>
						<button className="bg-[var(--background-secondary)] text-gray-300 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
							<Linkedin className="h-4 w-4" />
							LinkedIn
						</button>
						<button className="bg-[var(--background-secondary)] text-gray-300 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
							<Twitter className="h-4 w-4" />
							Twitter
						</button>
						<button className="bg-[var(--background-secondary)] text-gray-300 hover:bg-gray-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
							<Instagram className="h-4 w-4" />
							Instagram
						</button>
					</div>
				</div>

				{/* Key Focus Area */}
				<div className="bg-[var(--background-primary)] border-none rounded-lg p-6 shadow-md mb-6">
					<h3 className="text-xl font-semibold text-white mb-4">
						Key Focus Area Sector Interested
					</h3>
					<div className="flex flex-wrap gap-2">
						<span className="bg-[var(--background-secondary)] text-gray-300 px-3 py-1 rounded-full text-sm">
							B2B & B2C Tech
						</span>
					</div>
				</div>

				{/* Experience Section */}
				<ExperienceSection experience={recentExperience} />

				{/* Education Section */}
				<EducationSection education={recentEducation} />

				{/* Feature Articles */}
				<FeatureArticlesSection posts={posts} />
			</div>
		</div>
	);
}
