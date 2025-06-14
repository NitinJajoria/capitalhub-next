export const mockDealDetails = {
	1: {
		_id: "1",
		name: "Series A Funding Round",
		startupId: {
			_id: "startup1",
			company: "WashOWash",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1737609601/TheCapitalHub/users/profilePictures/sl9dmrdtvxv01d7fad3e.webp",
			sector: "B2B",
			description:
				"Effortless Laundry, Sustainable Solutions - B2B & B2C Laundry Excellence. Welcome to Wash O Wash, where sustainability meets convenience in laundry care. Based in Hyderabad, we are committed to redefining the laundry experience through a unique blend of B2B and B2C services. Our mission is simple: to provide top-quality laundry and dry-cleaning solutions while championing eco-friendly practices and customer satisfaction.",
			noOfEmployees: 20,
			founderId: {
				_id: "founder1",
				firstName: "Saran Kumar",
				lastName: "KV",
				profilePicture:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1734770085/TheCapitalHub/startUps/logos/bzbkmzbjk2n8oeav5ucz.webp",
				designation: "Co Founder",
				bio: "I am the Co-Founder of Wash O Wash, a rapidly growing laundry and dry cleaning business headquartered in Hyderabad. With a passion for operational excellence and sustainable growth, I have been instrumental in shaping the company's strategy across B2B and B2C segments, driving customer satisfaction and profitability. My expertise spans finance, operations, and strategic management, with a proven track record of building scalable business models that balance innovation with execution. At Wash O Wash, I oversee key initiatives, including R&D, recruitment, finances, compliance, and strategic decision-making for the company's expansion into new markets and services. Prior to this venture, I honed my skills in finance and operations, managing complex projects and leading teams to deliver high-impact results. My entrepreneurial journey is fueled by a commitment to sustainability, team collaboration, and creating value for all stakeholders.",
				linkedin: "https://linkedin.com/in/sarankumarkv",
			},
		},
		fundingAsk: "50000000",
		currentFunding: "15000000",
		interestedInvestors: [
			{
				investor: {
					_id: "inv1",
					firstName: "Utpal",
					lastName: "Joshi",
					profilePicture:
						"https://res.cloudinary.com/drjt9guif/image/upload/v1739173526/TheCapitalHub/users/profilePictures/bqahgyrlehxb7qjeja8h.webp",
					designation: "Founder & CEO",
				},
				proposedInvestment: 1000000,
			},
			{
				investor: {
					_id: "inv2",
					firstName: "Aditya",
					lastName: "Praveen",
					profilePicture:
						"https://res.cloudinary.com/drjt9guif/image/upload/v1739173526/TheCapitalHub/users/profilePictures/bqahgyrlehxb7qjeja8h.webp",
					designation: "Analyst - Startup Funding",
				},
				proposedInvestment: 1000000,
			},
			{
				investor: {
					_id: "inv3",
					firstName: "Aashi",
					lastName: "",
					profilePicture:
						"https://res.cloudinary.com/drjt9guif/image/upload/v1739173526/TheCapitalHub/users/profilePictures/bqahgyrlehxb7qjeja8h.webp",
					designation: "",
				},
				proposedInvestment: 0,
			},
			{
				investor: {
					_id: "inv4",
					firstName: "Harsh",
					lastName: "Shah",
					profilePicture:
						"https://res.cloudinary.com/drjt9guif/image/upload/v1742365002/undefined/startUps/logos/yp5xhumrtfzaxlo2cr1z.webp",
					designation: "Founder & CEO",
				},
				proposedInvestment: 0,
			},
		],
		highlights: [
			{ key: "Revenue", value: "₹2M ARR", icon: "trending-up" },
			{ key: "Growth", value: "150% YoY", icon: "trending-up" },
			{ key: "Customers", value: "500+ Enterprise", icon: "users" },
			{ key: "Market Size", value: "₹50M TAM", icon: "globe" },
		],
		documents: [
			{
				fileName: "Pitch Deck.pdf",
				folderName: "pitchdeck",
				fileUrl:
					"https://drive.google.com/file/d/1F1b9TVq3YvEe8pQ16rZQJRPtbgwJgPKf/view?usp=drivesdk",
			},
			// {
			// 	fileName: "Financial Projections.xlsx",
			// 	folderName: "financials",
			// 	fileUrl: "#",
			// },
			{
				fileName: "Wash o Wash legal",
				folderName: "legal and compliance",
				fileUrl:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1743581873/undefined/legal%20and%20compliance/ohwkdlcl0chrmtkrivxc.jpg",
			},
		],
		pitchRecordings: [
			{
				fileUrl:
					"https://res.cloudinary.com/drjt9guif/image/upload/v1737725051/undefined/onelinkPitch/xbebrnwzozgzx91gmgr7.webp",
				videoUrl: "https://www.youtube.com/watch?v=ShHgMFKXJRs",
				userMessage:
					"Hi, everyone! I would like to showcase my product and its working through my pitch which I've uploaded for you to understand the working of my product and its benefits. We're revolutionizing the laundry industry with sustainable solutions that benefit both businesses and consumers. Our unique approach combines technology with environmental responsibility.",
			},
		],
		productImages: [
			"https://res.cloudinary.com/drjt9guif/image/upload/v1737609601/TheCapitalHub/users/profilePictures/sl9dmrdtvxv01d7fad3e.webp",
			"https://res.cloudinary.com/drjt9guif/image/upload/v1743249172/undefined/onelinkPitch/dxlsbqjbp3tlmsglpzlr.webp",
			"https://res.cloudinary.com/drjt9guif/image/upload/v1737725051/undefined/onelinkPitch/xbebrnwzozgzx91gmgr7.webp",
		],
		productDescription:
			"Our comprehensive laundry solution includes state-of-the-art washing equipment, eco-friendly detergents, and a seamless digital platform for order management and tracking.",
		fundingProportion: [
			{ name: "Technology Development", percentage: 40 },
			{ name: "Marketing & Sales", percentage: 30 },
			{ name: "Operations", percentage: 20 },
			{ name: "Working Capital", percentage: 10 },
		],
		upcomingPitchDay: {
			_id: "pitch1",
			startTime: "2024-03-15T10:00:00Z",
			endTime: "2024-03-15T11:00:00Z",
			description:
				"Join us for an exclusive pitch session where we'll dive deep into our business model, growth strategy, and funding requirements.",
		},
		featured: true,
		createdAt: "2024-01-15",
	},
	// 2: {
	// 	_id: "67ee1b454ab1e986fa242716",
	// 	startupId: {
	// 		socialLinks: {
	// 			website: "https://www.riseupp.com/",
	// 			linkedin: "https://www.linkedin.com/company/riseupp/",
	// 			twitter: "@riseupp_edu",
	// 			instagram: "https://www.instagram.com/riseupp_edu/#",
	// 		},
	// 		_id: "67d297186c1107f7839f5f6b",
	// 		company: "RiseUpp",
	// 		founderId: {
	// 			_id: "67d294056c1107f7839f5bc3",
	// 			firstName: "Hari",
	// 			lastName: "Rastogi",
	// 			profilePicture:
	// 				"https://res.cloudinary.com/drjt9guif/image/upload/v1741853700/TheCapitalHub/users/profilePictures/vm1btjwuqakusrca7kfm.webp",
	// 			designation: "",
	// 			linkedin: "",
	// 			userName: "harirastogi",
	// 		},
	// 		sector: "Education",
	// 		location: "Bengaluru",
	// 		noOfEmployees: 12,
	// 		logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1743502376/TheCapitalHub/users/profilePictures/fm6vindxrrbeycmsxvuu.webp",
	// 		description:
	// 			"RiseUpp.com is India's No.1 AI-powered marketplace for online degrees and certificates, solving course discovery and enrollment challenges in India’s $3B+ online higher education market, expected to grow to $11B by 2030. Founded by IIT & IIM alumni, it is backed by the Nvidia Inception Program and Founder Institute USA.",
	// 	},
	// 	isActive: true,
	// 	productImages: [],
	// 	fundingAsk: 0,
	// 	interestedInvestors: [
	// 		{
	// 			investor: {
	// 				_id: "680f326a7c41aae2dd45314a",
	// 				firstName: "Aashi",
	// 				lastName: ".",
	// 				profilePicture:
	// 					"https://res.cloudinary.com/drjt9guif/image/upload/v1745826567/undefined/startUps/logos/pk3ofzrloc6whjby7uuj.webp",
	// 				designation: "",
	// 			},
	// 			proposedInvestment: 0,
	// 			_id: "680f35d07c41aae2dd454466",
	// 		},
	// 		{
	// 			investor: {
	// 				_id: "668e52b4025ee2fe4348edaf",
	// 				firstName: "Harsh",
	// 				lastName: "Shah",
	// 				profilePicture:
	// 					"https://res.cloudinary.com/drjt9guif/image/upload/v1742365002/undefined/startUps/logos/yp5xhumrtfzaxlo2cr1z.webp",
	// 				designation: "Founder & CEO",
	// 			},
	// 			proposedInvestment: 0,
	// 			_id: "684401013166eb1c5011aeba",
	// 		},
	// 	],
	// 	highlights: [],
	// 	fundingProportion: [],
	// 	createdAt: "2025-04-03T05:23:17.898Z",
	// 	updatedAt: "2025-06-07T09:06:09.870Z",
	// 	__v: 182,
	// 	documents: [
	// 		{
	// 			_id: "67ebbca392a9736d081030a2",
	// 			fileName: "1743502494363_RiseUpp_ Updated Pitch Deck_15_March2025.pdf",
	// 			folderName: "pitchdeck",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1R6nQ4oUs0PM9OOh7NIB76sIxF6Q9jrIJ/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbe0492a9736d08103151",
	// 			fileName: "1743502849238_Hari Pan Card (2).jpeg",
	// 			folderName: "kycdetails",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1Sy_8Du-C-jEEe4GzhYIAWNub_5tfPWSF/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbe0892a9736d08103153",
	// 			fileName: "1743502852888_Hari Aadhar Card (1).jpg",
	// 			folderName: "kycdetails",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1hqTw9qj3tztR9oCfLknLKeYnaqEUMGDG/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbe0d92a9736d08103155",
	// 			fileName: "1743502856988_IMG-20250316-WA0021(1).jpg",
	// 			folderName: "kycdetails",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/12RMnD5D8ITQSEevrafMWcE3KhhtRMa-a/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbe1192a9736d08103157",
	// 			fileName: "1743502861819_aadhar-pusparaj.pdf",
	// 			folderName: "kycdetails",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/175Usd8dj3zXuz19Ovc7-fwTDKOH9x5Wl/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbe1592a9736d08103159",
	// 			fileName: "1743502865943_PAN_Educorn (2).pdf",
	// 			folderName: "kycdetails",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1uuX5G6P2OyvS7ymlkqGiO-EvXFH4LR1B/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbea292a9736d0810317b",
	// 			fileName: "1743503007890_AOA.pdf",
	// 			folderName: "legal and compliance",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1oRDt5kRoOKYKhotUmzFPHR3I6eclQ8KM/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbea792a9736d0810317d",
	// 			fileName: "1743503011456_Company Incorporation (2).pdf",
	// 			folderName: "legal and compliance",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1eF7h0O4ggrZFCBBSzgIjq7wagEvvTaJI/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbeab92a9736d0810317f",
	// 			fileName: "1743503015738_MOA.pdf",
	// 			folderName: "legal and compliance",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1w5PiHAMwvxKT060rOzCkDCXgemH7HYrl/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbec792a9736d08103192",
	// 			fileName:
	// 				"1743503044556_Startup India Certificate DIPP RiseUpp (2).pdf",
	// 			folderName: "legal and compliance",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1YnHVTtgM_gjXk2nsgO1wb18vM8rYI-v_/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbf2d92a9736d081031b4",
	// 			fileName: "1743503146204_RiseUpp Cap Table (1).pdf",
	// 			folderName: "business",
	// 			fileUrl:
	// 				"https://drive.google.com/file/d/1nagEEcQkm9IHB_Lsyz4O-fKTVHLXMz42/view?usp=drivesdk",
	// 		},
	// 		{
	// 			_id: "67ebbf3f92a9736d081031b8",
	// 			fileName:
	// 				"1743503162992_POA for Riseupp â 8-Week Fundraising Plan.docx",
	// 			folderName: "business",
	// 			fileUrl:
	// 				"https://docs.google.com/document/d/1oVeDObUr9AEGhu9UfNptdotWZqbszeG7/edit?usp=drivesdk&ouid=102522750144493169993&rtpof=true&sd=true",
	// 		},
	// 	],
	// 	pitchRecordings: [],
	// 	upcomingPitchDay: null,
	// },
};

export const mockDeals = [
	{
		_id: "1",
		name: "Series A Funding Round",
		startupId: {
			_id: "startup1",
			company: "WashOWash",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1737609601/TheCapitalHub/users/profilePictures/sl9dmrdtvxv01d7fad3e.webp",
			sector: "B2B",
			description:
				"Effortless Laundry, Sustainable Solutions - B2B & B2C Laundry Excellence. Welcome to Wash O Wash, where sustainability meets convenience in laundry care.",
			noOfEmployees: 20,
		},
		fundingAsk: "50000000",
		interestedInvestors: [
			{
				investor: {
					_id: "inv1",
					firstName: "John",
					lastName: "Doe",
					profilePicture: "/placeholder.svg?height=40&width=40",
					designation: "Angel Investor",
				},
				proposedInvestment: 5000000,
			},
		],
		highlights: [
			{ key: "Revenue", value: "₹2.5Cr", icon: "trending-up" },
			{ key: "Growth", value: "150% YoY", icon: "trending-up" },
			{ key: "Market Size", value: "₹500Cr", icon: "trending-up" },
		],
		featured: true,
		createdAt: "2024-01-15",
	},
	{
		_id: "2",
		name: "Seed Funding Round",
		startupId: {
			_id: "startup2",
			company: "RiseUpp",
			logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1743502376/TheCapitalHub/users/profilePictures/fm6vindxrrbeycmsxvuu.webp",
			sector: "Education",
			description:
				"RiseUpp.com is India's No.1 AI-powered marketplace for online degrees and certificates, solving course discovery and enrollment challenges.",
			noOfEmployees: 12,
		},
		fundingAsk: "25000000",
		interestedInvestors: [],
		highlights: [
			{ key: "Users", value: "10K+", icon: "users" },
			{ key: "Retention", value: "85%", icon: "trending-up" },
			{ key: "Revenue", value: "₹50L", icon: "trending-up" },
		],
		featured: false,
		createdAt: "2024-02-01",
	},
];
