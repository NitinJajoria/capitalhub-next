const mockProducts = [
	{
		id: "A9X3L7B2QD",
		name: "FN65",
		tagline: "AI for future.",
		description:
			"This is information about our company. We are building the next generation of AI tools for businesses.",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744377084/undefined/products/iwrzlem6uxr0sktldeje.webp",
		launchDate: "2025-04-11T00:00:00.000Z",
		votes: {
			upvotes: 2,
			downvotes: 1,
			userVoted: null,
		},
		commentCount: 2,
		shares: 13,
		founder: {
			name: "Dhairya Jain",
			avatar:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1741440028/undefined/startUps/logos/clesqkv4cswujvw9gb5v.webp",
			bio: "I have been associated with The Capital Hub as a Full-Stack Developer for more than 6 months",
		},
		coreValues: [
			"This is our core value",
			"We believe in innovation and creativity",
			"Customer satisfaction is our top priority",
		],
		team: [
			{
				name: "Nitin Kumar",
				role: "Full Stack Developer Intern",
				bio: "Full Stack Developer | MERN Stack | B.Tech @ DTU",
				avatar:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
				linkedin: "https://linkedin.com/in/nitinkumar",
			},
			{
				name: "Aman Dwivedi",
				role: "Team Lead",
				bio: "Hi! Thank you for taking the time to read this section. I’m Aman, dedicated to building scalable systems using the best technology stacks. I focus on creating user-friendly solutions and managing end-to-end, community-driven tech products to maximize their potential.",
				avatar:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1737452924/undefined/startUps/logos/ks9ymhnp74ydwztbce1x.webp",
				linkedin: "https://www.linkedin.com/in/i-am-aman-dwivedi/",
			},
		],
		images: [
			"https://res.cloudinary.com/drjt9guif/image/upload/v1744377284/undefined/products/bekgm48pzhi5eqfnemsa.webp",
			"https://res.cloudinary.com/drjt9guif/image/upload/v1744377284/undefined/products/d3qwrl4kqs2yxloq5hkp.webp",
			"https://res.cloudinary.com/drjt9guif/image/upload/v1744376938/undefined/products/qi8orexlqb2nx9ppdzgr.webp",
		],
		tags: ["AI", "Finance", "AI/ML"],
		socialLinks: {
			website: "https://example.com",
			twitter: "https://twitter.com/example",
			linkedin: "https://linkedin.com/company/example",
			instagram: "https://instagram.com/example",
		},
		industry: "AI/ML",
		comments: [
			{
				id: "c1",
				text: "Good product",
				isSupporting: true,
				author: {
					id: "u1",
					name: "Pramod Badiger",
					avatar:
						"https://res.cloudinary.com/drjt9guif/image/upload/v1720428026/TheCapitalHub/startUps/logos/siorj2zc1q2ayvuwz7zw.webp",
				},
				createdAt: "2025-04-14T10:30:00.000Z",
				upvotes: 2,
				downvotes: 1,
				replies: [
					{
						id: "r1",
						text: "Good product but can be better in UI",
						author: {
							id: "u1",
							name: "Pramod Badiger",
							avatar:
								"https://res.cloudinary.com/drjt9guif/image/upload/v1720428026/TheCapitalHub/startUps/logos/siorj2zc1q2ayvuwz7zw.webp",
						},
						createdAt: "2025-04-14T11:15:00.000Z",
						upvotes: 1,
						downvotes: 1,
					},
				],
			},
		],
		rank: 1,
	},
	{
		id: "Z7K8M1T4RW",
		name: "GPT",
		tagline: "AI for future.",
		description:
			"GPT is a revolutionary AI platform that helps businesses automate their customer support and content creation.",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744376934/undefined/products/opy3nwksfgrimab9jgil.webp",
		launchDate: "2025-03-15T00:00:00.000Z",
		votes: {
			upvotes: 2,
			downvotes: 1,
			userVoted: null,
		},
		commentCount: 0,
		shares: 5,
		founder: {
			name: "Sam Altman",
			avatar: "/placeholder.svg?height=40&width=40",
			bio: "Founder and CEO of OpenAI",
		},
		coreValues: [
			"Democratizing AI for everyone",
			"Building safe and beneficial AI",
			"Continuous learning and improvement",
		],
		team: [
			{
				name: "Sam Altman",
				role: "CEO",
				bio: "Founder and CEO of OpenAI",
				avatar: "/placeholder.svg?height=40&width=40",
				linkedin: "https://linkedin.com/in/samaltman",
			},
		],
		images: [
			"/placeholder.svg?height=500&width=1000&text=GPT+Screenshot+1",
			"/placeholder.svg?height=500&width=1000&text=GPT+Screenshot+2",
		],
		tags: ["AI", "SaaS"],
		socialLinks: {
			website: "https://example.com",
			twitter: "https://twitter.com/example",
		},
		industry: "AI/ML",
		comments: [],
		rank: 2,
	},
	{
		id: "J5V9P6CY0N",
		name: "Flowly",
		tagline: "Stay in flow, get more done.",
		description:
			"Flowly is a productivity tool that helps you stay focused and get more done by managing your time effectively.",
		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744714906/undefined/products/w0o6yta2drqfkeedcz7q.webp",
		launchDate: "2025-02-20T00:00:00.000Z",
		votes: {
			upvotes: 0,
			downvotes: 0,
			userVoted: null,
		},
		commentCount: 1,
		shares: 3,
		founder: {
			name: "Jane Smith",
			avatar: "/placeholder.svg?height=40&width=40",
			bio: "Productivity enthusiast and software engineer",
		},
		coreValues: [
			"Helping people achieve flow state",
			"Simplifying productivity",
			"Creating tools that adapt to your workflow",
		],
		team: [
			{
				name: "Jane Smith",
				role: "Founder & CEO",
				bio: "Productivity enthusiast and software engineer",
				avatar: "/placeholder.svg?height=40&width=40",
				linkedin: "https://linkedin.com/in/janesmith",
			},
		],
		images: [
			"/placeholder.svg?height=500&width=1000&text=Flowly+Screenshot+1",
			"/placeholder.svg?height=500&width=1000&text=Flowly+Screenshot+2",
		],
		tags: ["Productivity", "IOT"],
		socialLinks: {
			website: "https://example.com",
			twitter: "https://twitter.com/example",
		},
		industry: "Productivity",
		comments: [
			{
				id: "c2",
				text: "This app has really helped me stay focused during work hours!",
				isSupporting: true,
				author: {
					id: "u2",
					name: "Alex Johnson",
					avatar: "/placeholder.svg?height=40&width=40",
				},
				createdAt: "2025-03-01T14:20:00.000Z",
				upvotes: 3,
				downvotes: 0,
				replies: [],
			},
		],
		rank: 3,
	},
];

export default mockProducts;
