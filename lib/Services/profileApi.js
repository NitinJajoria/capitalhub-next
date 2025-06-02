// Mock data for user profiles
const mockUsers = {
	"nitin.kumar": {
		_id: "671c86508a5567abe4bcf18b",
		firstName: "Nitin",
		lastName: "Kumar",
		email: "nitinjajoria97@gmail.com",
		profilePicture:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
		designation: "Full Stack Developer",
		location: "Delhi, India",
		bio: "Full Stack Developer | MERN Stack | B.Tech @ DTU",
		publicBio:
			"Full Stack Developer passionate about building scalable web applications",
		privateAbout:
			"Currently working on multiple projects including e-commerce platforms and fintech solutions. Looking for new opportunities in product development.",
		yearsOfExperience: "1",
		isInvestor: false,
		connections: Array(247).fill(null),

		startUp: {
			company: "Capital Hub",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744103043/TheCapitalHub/users/profilePictures/piqqmxayjuyblffroz8f.webp",
			location: "Bangalore",
			startedAtDate: "2022-01-15",
			stage: "Early Stage",
			sector: "B2B",
			description:
				"Welcome to Capital HUB, where our mission is to empower millions of aspiring Indian entrepreneurs in building successful startups. Our platform provides a dynamic ecosystem, connecting startups with investors and mentors, fostering growth and innovation. With a relentless commitment to supporting the startup community, we strive to be the driving force behind India's entrepreneurial revolution. Join us on this exciting journey as we collectively shape a thriving future for the Indian startup landscape.",
			socialLinks: {
				website: "https://thecapitalhub.in",
				linkedin: "https://in.linkedin.com/company/thecapitalhub",
				twitter: "https://twitter.com/thecapitalhub",
			},
		},

		recentExperience: [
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
		],

		recentEducation: [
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
		],

		events: [
			{
				_id: "event1",
				title: "Team Meetup",
				description:
					"Monthly team sync and planning session for upcoming projects and milestones",
				date: "2024-01-15",
				eventType: "Team Meeting",
				virtual: true,
				bookings: Array(12).fill(null),
				privateEvent: false,
				privateDetails: "Discussing Q1 roadmap and resource allocation",
			},
			{
				_id: "event2",
				title: "1:1 Mentoring Session",
				description:
					"Personal mentoring session for career guidance and technical discussions",
				date: "2024-01-20",
				eventType: "Mentoring",
				virtual: true,
				bookings: Array(5).fill(null),
				privateEvent: true,
				privateDetails: "Focus on leadership skills and project management",
			},
		],

		communities: [
			{
				_id: "community1",
				name: "Startup Founders Hub",
				about:
					"A community for startup founders to share experiences, network, and learn from each other",
				image:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1744188345/TheCapitalHub/posts/images/q1xvupfdc0qgb5pmr94n.webp",
				members: Array(1250).fill(null),
				createdAt: "2023-08-15",
				isOpen: true,
				subscription: "free",
				isPublic: true,
			},
			{
				_id: "community2",
				name: "Tech Leaders Circle",
				about:
					"Exclusive community for senior tech professionals and engineering leaders",
				image:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1740037332/TheCapitalHub/posts/images/w2dlrtoala3b2iln5y2x.webp",
				members: Array(89).fill(null),
				createdAt: "2023-11-20",
				isOpen: false,
				subscription: "paid",
				amount: "2500",
				isPublic: false,
				privateDetails:
					"Invitation-only community with monthly virtual meetups",
			},
		],

		posts: [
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
		],
	},

	"sarah-investor": {
		_id: "user456",
		firstName: "Sarah",
		lastName: "Johnson",
		email: "sarah.johnson@ventures.com",
		profilePicture: "/placeholder.svg?height=128&width=128",
		designation: "Senior Investment Partner",
		location: "Bangalore",
		bio: "Angel Investor | Startup Mentor | 15+ years in VC",
		publicBio:
			"Passionate about supporting early-stage startups in fintech and healthtech",
		privateAbout:
			"Managing a portfolio of 25+ startups with total AUM of $50M. Focus on Series A and B rounds.",
		yearsOfExperience: "15",
		isInvestor: true,
		connections: Array(892).fill(null),

		investor: {
			companyName: "Venture Capital Partners",
			logo: "/placeholder.svg?height=64&width=64",
			location: "Bangalore",
			startedAtDate: "2018-03-01",
			stage: "Growth Stage",
			sector: "Investment",
			description:
				"Leading venture capital firm focused on early-stage technology startups",
			socialLinks: {
				website: "https://vcpartners.com",
				linkedin: "https://linkedin.com/company/vc-partners",
			},
		},

		recentExperience: [
			{
				role: "Senior Investment Partner",
				companyName: "Venture Capital Partners",
				logo: "/placeholder.svg?height=48&width=48",
				location: "Bangalore",
				experienceDuration: {
					startYear: "2018-03",
					endYear: null,
				},
				description:
					"Leading investment decisions for early-stage startups. Managed portfolio worth $50M+ with 25+ active investments.",
				privateDetails:
					"Annual carry: 20%. Personal investment capacity: $2M per deal.",
			},
		],

		recentEducation: [
			{
				course: "MBA Finance",
				schoolName: "Indian School of Business (ISB)",
				logo: "/placeholder.svg?height=48&width=48",
				location: "Hyderabad",
				passoutYear: "2008-05",
				description:
					"Specialized in venture capital and private equity. Dean's list for academic excellence.",
				privateDetails:
					"GMAT Score: 740. Thesis on emerging market investments.",
			},
		],

		events: [
			{
				_id: "event3",
				title: "Startup Pitch Review",
				description:
					"Weekly session to review and evaluate startup pitches for potential investment",
				date: "2024-01-18",
				eventType: "Investment Review",
				virtual: false,
				bookings: Array(8).fill(null),
				privateEvent: false,
			},
		],

		communities: [
			{
				_id: "community3",
				name: "Angel Investors Network",
				about:
					"Network of angel investors sharing deal flow and investment insights",
				image: "/placeholder.svg?height=128&width=400",
				members: Array(456).fill(null),
				createdAt: "2023-05-10",
				isOpen: false,
				subscription: "paid",
				amount: "5000",
				isPublic: true,
			},
		],

		posts: [
			{
				_id: "post4",
				description:
					"Just closed our investment in an amazing fintech startup! 🎉 Their innovative approach to digital payments in rural markets has huge potential. Excited to support their journey.",
				createdAt: "2024-01-12",
				likes: Array(156).fill(null),
				comments: Array(34).fill(null),
				resharedCount: 28,
				privatePost: false,
			},
			{
				_id: "post5",
				description:
					"Portfolio update: 3 exits this quarter with average 8x returns. Market conditions are challenging but quality startups continue to perform well.",
				createdAt: "2024-01-08",
				likes: Array(89).fill(null),
				comments: Array(19).fill(null),
				resharedCount: 12,
				privatePost: true,
				privateDetails: "Total exit value: $24M. IRR: 35%",
			},
		],

		startupsInvested: [
			{
				_id: "startup1",
				name: "FinTech Solutions",
				description: "Digital payment platform for rural markets",
				logo: "/placeholder.svg?height=64&width=64",
				location: "Mumbai",
				sector: "FinTech",
				stage: "Series A",
				investmentDate: "2023-09-15",
				investmentAmount: "2000000",
				equity: "12",
				valuation: "15000000",
				returns: "1.2",
				isPrivate: false,
			},
			{
				_id: "startup2",
				name: "HealthTech Innovations",
				description: "AI-powered diagnostic tools for healthcare",
				logo: "/placeholder.svg?height=64&width=64",
				location: "Bangalore",
				sector: "HealthTech",
				stage: "Seed",
				investmentDate: "2023-11-20",
				investmentAmount: "500000",
				equity: "8",
				valuation: "6000000",
				returns: "0.9",
				isPrivate: true,
			},
			{
				_id: "startup3",
				name: "EduTech Platform",
				description: "Online learning platform for professional skills",
				logo: "/placeholder.svg?height=64&width=64",
				location: "Delhi",
				sector: "EdTech",
				stage: "Series B",
				investmentDate: "2022-12-10",
				investmentAmount: "5000000",
				equity: "15",
				valuation: "30000000",
				returns: "2.8",
				isPrivate: false,
			},
		],
	},
};

// Simulate API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchUserProfile = async (username, profileType) => {
	await delay(1000); // Simulate network delay

	const userData = mockUsers[username];

	if (!userData) {
		throw new Error("User not found");
	}

	// Return different data based on profile type
	if (profileType === "private") {
		return userData; // Return all data for private profile
	} else {
		// Filter out private information for public profile
		const publicData = { ...userData };

		// Remove private fields
		delete publicData.email;
		delete publicData.privateAbout;

		// Filter private experience details
		if (publicData.recentExperience) {
			publicData.recentExperience = publicData.recentExperience.map((exp) => {
				const { privateDetails, ...publicExp } = exp;
				return publicExp;
			});
		}

		// Filter private education details
		if (publicData.recentEducation) {
			publicData.recentEducation = publicData.recentEducation.map((edu) => {
				const { privateDetails, ...publicEdu } = edu;
				return publicEdu;
			});
		}

		// Filter private events
		if (publicData.events) {
			publicData.events = publicData.events
				.filter((event) => !event.privateEvent)
				.map((event) => {
					const { privateDetails, ...publicEvent } = event;
					return publicEvent;
				});
		}

		// Filter private communities
		if (publicData.communities) {
			publicData.communities = publicData.communities
				.filter((community) => community.isPublic !== false)
				.map((community) => {
					const { privateDetails, ...publicCommunity } = community;
					return publicCommunity;
				});
		}

		// Filter private posts
		if (publicData.posts) {
			publicData.posts = publicData.posts
				.filter((post) => !post.privatePost)
				.map((post) => {
					const { privateDetails, ...publicPost } = post;
					return publicPost;
				});
		}

		// Filter private startups for investors
		if (publicData.startupsInvested) {
			publicData.startupsInvested = publicData.startupsInvested
				.filter((startup) => !startup.isPrivate)
				.map((startup) => {
					// Remove sensitive investment details for public view
					const { investmentAmount, equity, returns, ...publicStartup } =
						startup;
					return publicStartup;
				});
		}

		return publicData;
	}
};

export const connectWithUser = async (userId, message) => {
	await delay(800);

	// Simulate connection request
	return {
		success: true,
		message: "Connection request sent successfully",
	};
};

export const shareProfile = async (profileUrl, platform) => {
	await delay(500);

	// Simulate sharing
	return {
		success: true,
		message: `Profile shared on ${platform}`,
	};
};
