const newsData = [
	{
		author: "Kieran Alger",
		title:
			"Puma Says It Made the Fastest Running Shoe Ever. We Put It to the Test",
		description:
			"Puma claims its latest Fast-R Nitro Elite 3 hi-tech shoe will boost efficiency for all runners. WIRED compared it to the leading competition to separate the facts from the marketing jargon.",
		url: "https://www.wired.com/story/puma-says-it-made-the-fastest-running-shoe-ever-we-put-it-to-the-test/",
		urlToImage:
			"https://media.wired.com/photos/6811316ba5aae39def1ff40e/191:100/w_1280,c_limit/puma-shoes-gear.jpg",
		publishedAt: "2025-05-07T11:00:00Z",
		source: "Wired",
	},
	{
		author: "Rebecca Torrence",
		title: "Meet the 10 AI startup unicorns with tiny teams",
		description:
			"These AI startups are hitting billion-dollar valuations with 50 employees or fewer as founders use new tech to maintain lean teams.",
		url: "https://www.businessinsider.com/ai-startup-unicorns-with-tiny-teams-2025-5",
		urlToImage:
			"https://i.insider.com/6819319ac6ad288d1480140c?width=1200&format=jpeg",
		publishedAt: "2025-05-07T09:00:02Z",
		source: "Business Insider",
	},
	{
		author: "Riddhi Kanetkar",
		title:
			"This edtech startup bills itself as the 'Duolingo for exams.' Check out the pitch deck Alice.Tech used to raise $4.8 million.",
		description:
			"Y Combinator alumni Alice.Tech offers students a platform where they can access personalized learning materials.",
		url: "https://www.businessinsider.com/pitch-deck-alice-tech-funding-ai-edtech-2025-5",
		urlToImage:
			"https://i.insider.com/6819c9a2a466d2b74ab51f4a?width=1200&format=jpeg",
		publishedAt: "2025-05-07T07:00:01Z",
		source: "Business Insider",
	},
	{
		author: "Malik Jackson",
		title:
			"Downtown Kansas City business owners issuing a warning: ‘This isn’t a political issue—it’s a safety issue’",
		description:
			"After decades of serving the Kansas City community, downtown business owners say they’re at a breaking point.",
		url: "https://fox4kc.com/news/downtown-kansas-city-business-owners-issuing-a-warning-this-isnt-a-political-issue-its-a-safety-issue/",
		urlToImage:
			"https://media.zenfs.com/en/wdaf_articles_412/90bd19d29440a201151e3e7406d96908",
		publishedAt: "2025-05-07T02:11:00Z",
		source: "WDAF FOX4 Kansas City",
	},
	{
		author: "Katherine Tangalakis-Lippert",
		title:
			"Alexis Ohanian says robotics will soon level the parental playing field between men and women",
		description:
			"At the Milken Global Conference, Alexis Ohanian said rich households will soon have robot helpers that level the parental playing field.",
		url: "https://www.businessinsider.com/alexis-ohanian-robotics-level-parental-playing-field-men-women-gap-2025-5",
		urlToImage:
			"https://i.insider.com/681aa2dbc6ad288d1480380d?width=1200&format=jpeg",
		publishedAt: "2025-05-07T02:24:03Z",
		source: "Business Insider",
	},
	{
		author: "Emma Roth",
		title: "The Game Boy Advance emulator for the Nintendo Switch is here",
		description:
			"The new Nintendo Switch Online update includes support for the long-awaited Game Boy Advance emulator, featuring classic titles like Super Mario Advance 4 and The Legend of Zelda: The Minish Cap.",
		url: "https://www.theverge.com/2025/5/7/23716530/nintendo-switch-online-game-boy-advance-update",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/mnpR8TPQfPg0V-YrS3rScXcDlmA=/0x0:1770x926/1200x628/filters:focal(885x463:886x464)/cdn.vox-cdn.com/uploads/chorus_asset/file/25396468/nintendo_gameboy.png",
		publishedAt: "2025-05-07T01:20:00Z",
		source: "The Verge",
	},
	{
		author: "Jason Abbruzzese",
		title: "Apple’s AI plans will be revealed in June. Here’s what to expect",
		description:
			"Apple is expected to unveil its AI initiatives at WWDC 2025, with new integrations likely to appear in iOS 18 and macOS updates.",
		url: "https://www.cnbc.com/2025/05/07/apples-ai-plans-to-be-revealed-at-wwdc-2025.html",
		urlToImage:
			"https://image.cnbcfm.com/api/v1/image/107207472-1682702751673-gettyimages-1251577096-090a1309_45ecfd71-bcf5-4e92-a46e-fd7c64dd4c88.jpeg?v=1682702802",
		publishedAt: "2025-05-07T00:45:00Z",
		source: "CNBC",
	},
	{
		author: "Jacob Krol",
		title: "The best noise-canceling headphones of 2025 (so far)",
		description:
			"We tested the latest headphones from Sony, Bose, Apple, and others to see which offers the best noise cancellation, comfort, and battery life.",
		url: "https://www.cnn.com/cnn-underscored/reviews/best-noise-canceling-headphones",
		urlToImage:
			"https://media.cnn.com/api/v1/images/stellar/prod/noise-canceling-headphones-lead-underscored.jpg",
		publishedAt: "2025-05-06T23:00:00Z",
		source: "CNN",
	},
	{
		author: "Tom Warren",
		title:
			"Microsoft announces new Surface Pro and Surface Laptop models with AI features",
		description:
			"Microsoft has revealed the latest Surface devices with built-in neural processors to accelerate AI tasks in Windows 12.",
		url: "https://www.theverge.com/2025/5/6/23716239/microsoft-surface-pro-laptop-windows-12-ai",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/TfAG_95xHcmcAeLv2ErMi4RplFo=/0x0:2040x1360/1200x628/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/25394647/vpavic_20220425_5176_0009.jpg",
		publishedAt: "2025-05-06T21:00:00Z",
		source: "The Verge",
	},
	{
		author: "Nilay Patel",
		title: "Google Pixel Fold 2: Everything we know so far",
		description:
			"Google is expected to unveil its second-generation foldable phone with a bigger display and upgraded Tensor G4 chip.",
		url: "https://www.theverge.com/2025/5/6/23715834/google-pixel-fold-2-rumors-specs-release-date",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/kfKqodPcPdxlB6jvUoF3W8fJ6Mo=/0x0:2040x1360/1200x628/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/25393234/vpavic_20230425_6846_0020.jpg",
		publishedAt: "2025-05-06T19:30:00Z",
		source: "The Verge",
	},
	{
		author: "Sarah Perez",
		title: "Instagram is testing a new AI-powered search tool",
		description:
			"The platform is piloting a smarter search that understands natural language queries, making it easier to find content and creators.",
		url: "https://techcrunch.com/2025/05/06/instagram-ai-search-test/",
		urlToImage:
			"https://techcrunch.com/wp-content/uploads/2025/05/instagram-ai-search.jpg",
		publishedAt: "2025-05-06T18:00:00Z",
		source: "TechCrunch",
	},
	{
		author: "Sean Hollister",
		title: "Valve confirms Steam Deck 2 is in development",
		description:
			"Valve has officially stated a second-generation Steam Deck is coming, with improved performance and battery life.",
		url: "https://www.theverge.com/2025/5/6/23715789/valve-steam-deck-2-confirmation-release",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/1BNpA5G_v1O-JV6jmbXj-l6T7iw=/0x0:2040x1360/1200x628/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/25392757/ajohnson_20220316_5109_0011.jpg",
		publishedAt: "2025-05-06T16:45:00Z",
		source: "The Verge",
	},
	{
		author: "Mia Sato",
		title: "TikTok Shop’s rise and what it means for e-commerce",
		description:
			"TikTok’s commerce feature is growing rapidly, disrupting platforms like Amazon by integrating product discovery and purchase.",
		url: "https://www.theverge.com/2025/5/6/23715567/tiktok-shop-growth-ecommerce-strategy",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/F-EMkMvFZ_GZmzRb15fKMfh7tAE=/0x0:2040x1360/1200x628/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/25392573/tiktok_shop.jpg",
		publishedAt: "2025-05-06T15:30:00Z",
		source: "The Verge",
	},
	{
		author: "Andrew J. Hawkins",
		title:
			"Tesla’s Full Self-Driving is now available as a monthly subscription",
		description:
			"Tesla has switched to a new pricing model for FSD, allowing customers to pay monthly rather than a one-time fee.",
		url: "https://www.theverge.com/2025/5/6/23715422/tesla-fsd-subscription-pricing-change",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/8_KvjgdgzU1oK-BnkFQw2z5I2ow=/0x0:2040x1360/1200x628/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/25392498/tesla-fsd.jpg",
		publishedAt: "2025-05-06T14:45:00Z",
		source: "The Verge",
	},
	{
		author: "Mitchell Clark",
		title: "Amazon’s new warehouse robots can pick individual items",
		description:
			"The latest robotic arms deployed in Amazon fulfillment centers are capable of picking individual products rather than full bins.",
		url: "https://www.theverge.com/2025/5/6/23715349/amazon-warehouse-robots-item-picking",
		urlToImage:
			"https://cdn.vox-cdn.com/thumbor/vRM7iHLkZxT-1j8eo0onFMO3Syk=/0x0:2040x1360/1200x628/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/25392412/amazon-robotics.jpg",
		publishedAt: "2025-05-06T13:30:00Z",
		source: "The Verge",
	},
	{
		author: "Lauren Goode",
		title: "Meta’s VR strategy shifts to focus on workplace collaboration",
		description:
			"With slower growth in consumer VR, Meta is refocusing its virtual reality roadmap on tools for remote collaboration and enterprise use.",
		url: "https://www.wired.com/story/meta-vr-strategy-enterprise-collaboration/",
		urlToImage:
			"https://media.wired.com/photos/681143b8a5aae39def1ff4f5/191:100/w_1280,c_limit/meta-vr.jpg",
		publishedAt: "2025-05-06T12:15:00Z",
		source: "Wired",
	},
];
