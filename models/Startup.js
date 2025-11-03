import { Schema, model, models } from "mongoose";

// SUB-SCHEMAS
const oneLinkRequestSchema = new Schema({
	userId: {
		type: Schema.Types.ObjectId,
		ref: "Users",
	},
	status: {
		type: String,
		default: "pending",
		enum: ["pending", "approved", "rejected"],
	},
});

// MAIN STARTUP SCHEMA
const startUpSchema = new Schema(
	{
		// CORE IDENTITY & OWNERSHIP
		founderId: {
			type: Schema.Types.ObjectId,
			ref: "Users",
		},
		company: {
			type: String,
			required: true,
		},
		logo: {
			type: String,
		},

		// OneLink configuration
		onelink: {
			type: String,
			unique: true,
		},
		oneLinkRequest: [oneLinkRequestSchema],

		// COMPANY INFORMATION
		tagline: {
			type: String,
		},
		briefIntroduction: {
			type: String,
		},
		description: {
			type: String,
		},
		introductoryMessage: {
			type: String,
		},
		previousIntroductoryMessage: {
			type: Array,
		},

		// CLASSIFICATION & LOCATION
		sector: {
			type: String,
		},
		industryType: {
			type: String,
		},
		location: {
			type: String,
		},

		// ORGANIZATION DETAILS
		startedAtDate: {
			type: Date,
		},
		noOfEmployees: {
			type: Number,
		},
		age: {
			type: String,
		},

		// TEAM MANAGEMENT
		team: [
			{
				userId: {
					type: Schema.Types.ObjectId,
					ref: "Users",
				},
				name: {
					type: String,
				},
				designagtion: {
					type: String,
				},
				profilePic: {
					type: String,
				},
				userName: {
					type: String,
				},
			},
		],

		affilitedMembers: [
			{
				memberId: {
					type: Schema.Types.ObjectId,
					ref: "Users",
				},
				role: String,
				description: String,
				startDate: Date,
				endDate: Date,
				status: {
					type: String,
					enum: ["pending", "approved", "rejected"],
					default: "pending",
				},
			},
		],

		// VISION & STRATEGY
		vision: {
			type: String,
		},
		mission: {
			type: String,
		},
		keyFocus: {
			type: String,
		},

		// PROBLEM & SOLUTION
		problem: {
			type: String,
		},
		solution: {
			type: String,
		},

		// MARKET ANALYSIS
		marketLandscape: {
			type: String,
		},
		competitiveLandscape: {
			type: String,
		},
		competitors: {
			type: Array,
		},

		// Total Addressable Market
		TAM: {
			type: String,
		},
		// Serviceable Available Market
		SAM: {
			type: String,
		},
		// Serviceable Obtainable Market
		SOM: {
			type: String,
		},

		// BUSINESS STRATEGY
		businessModel: {
			type: String,
		},
		growthModel: {
			type: String,
		},
		growthStrategy: {
			type: String,
		},
		marketTraction: {
			type: String,
		},

		// FINANCIAL INFORMATION
		revenue: [
			{
				year: Number,
				amount: Number,
			},
		],
		expenses: {
			type: Number,
		},
		projections: {
			type: Array,
		},

		// Color card metrics for dashboard display
		colorCard: {
			last_round_investment: String,
			total_investment: String,
			no_of_investers: String,
			fund_ask: String,
			valuation: String,
			raised_funds: String,
			last_year_revenue: String,
			target: String,
		},

		// FUNDING DETAILS
		fundingAsk: {
			type: Number,
		},
		fundingsAsk: [
			{
				required: String,
				amount: String,
			},
		],
		preFundingAsk: {
			type: Number,
		},
		numberOfFundingRounds: {
			type: Number,
		},
		fundingRaised: {
			type: String,
		},
		lastFunding: {
			type: String,
		},

		investorProposals: {
			type: Array,
			default: [
				{
					name: String,
					email: String,
					phone: String,
				},
			],
		},

		// FUNDING QUESTIONNAIRE
		fundingViaCapitalhubQuestions: {
			targetMarket: String,
			whyRightTimeForYourStartUp: String,
			competitiveAdvantage: String,
			biggestCompetitors: String,
			revenueGenerated: String,
		},

		// STAGE & PROGRESS
		stage: {
			type: String,
		},
		companyStage: {
			type: String,
		},
		productStage: {
			type: String,
		},

		// ROADMAP & MILESTONES
		roadMap: [
			{
				date: String,
				milestone: String,
			},
		],
		milestones: [
			{
				type: Schema.Types.ObjectId,
				ref: "Milestones",
			},
		],

		// CONTACT & SOCIAL
		contactDetails: {
			fullName: String,
			phoneNumber: String,
			email: String,
		},
		socialLinks: {
			website: String,
			linkedin: String,
			twitter: String,
			instagram: String,
		},
		portfolio: String,

		// PERFORMANCE METRICS & TRACTION
		traction: {
			update: [
				{
					date: { type: String, default: "" },
					revenue: { type: Number, default: 0 },
					users: { type: Number, default: 0 },
				},
			],
			allUsers: { type: Number, default: 0 },
		},

		// READINESS ASSESSMENT
		readiness: {
			// Startup Readiness
			startup: {
				clearProblemStatement: { type: String, default: "" },
				minimumViableProduct: { type: String, default: "" },
				definedTargetMarket: { type: String, default: "" },
				marketResearchValidation: { type: String, default: "" },
				clearRevenueModel: { type: String, default: "" },
				readinessLevel: { type: Number, default: 0 },
				readinessDescription: {
					type: String,
					default:
						"Basic readiness level. Fundamental aspects need to be addressed.",
				},
				readinessDate: { type: String, default: "" },
			},

			// Team Readiness
			team: {
				completeFoundingTeam: { type: String, default: "" },
				relevantIndustryExperience: { type: String, default: "" },
				definedRolesResponsibilities: { type: String, default: "" },
				advisorsAndMentors: { type: String, default: "" },
				hiringAndScalingPlan: { type: String, default: "" },
				readinessLevel: { type: Number, default: 0 },
				readinessDescription: {
					type: String,
					default:
						"Basic readiness level. Fundamental aspects need to be addressed.",
				},
				readinessDate: { type: String, default: "" },
			},

			// Business Readiness
			business: {
				detailedBusinessPlan: { type: String, default: "" },
				keyMetricsForSuccess: { type: String, default: "" },
				financialProjections: { type: String, default: "" },
				keyPartnershipsResources: { type: String, default: "" },
				clearCompetitiveAdvantage: { type: String, default: "" },
				readinessLevel: { type: Number, default: 0 },
				readinessDescription: {
					type: String,
					default:
						"Basic readiness level. Fundamental aspects need to be addressed.",
				},
				readinessDate: { type: String, default: "" },
			},
		},
	},
	{
		timestamps: true,
	}
);

// INSTANCE METHODS
// Method to calculate total funding raised
startUpSchema.methods.getTotalFundingRaised = function () {
	return parseFloat(this.fundingRaised || 0);
};

// Method to check if startup is actively fundraising
startUpSchema.methods.isActiveFundraising = function () {
	return this.fundingAsk > 0 && this.stage !== "exited";
};

// Method to get current readiness level
startUpSchema.methods.getOverallReadinessLevel = function () {
	const startupLevel = this.readiness?.startup?.readinessLevel || 0;
	const teamLevel = this.readiness?.team?.readinessLevel || 0;
	const businessLevel = this.readiness?.business?.readinessLevel || 0;

	return Math.round((startupLevel + teamLevel + businessLevel) / 3);
};

// Method to get latest traction update
startUpSchema.methods.getLatestTraction = function () {
	if (!this.traction?.update?.length) return null;
	return this.traction.update[this.traction.update.length - 1];
};

// STATIC METHODS
// Find startups by stage
startUpSchema.statics.findByStage = function (stage) {
	return this.find({ stage });
};

// Find startups by sector
startUpSchema.statics.findBySector = function (sector) {
	return this.find({ sector });
};

// Find startups seeking funding
startUpSchema.statics.findSeekingFunding = function () {
	return this.find({ fundingAsk: { $gt: 0 } });
};

// Find startups by location
startUpSchema.statics.findByLocation = function (location) {
	return this.find({ location: new RegExp(location, "i") });
};

// INDEXES FOR PERFORMANCE
// Single field indexes
startUpSchema.index({ founderId: 1 });
startUpSchema.index({ sector: 1 });
startUpSchema.index({ stage: 1 });
startUpSchema.index({ location: 1 });
startUpSchema.index({ createdAt: -1 });
startUpSchema.index({ fundingAsk: 1 });
startUpSchema.index({ companyStage: 1 });
startUpSchema.index({ productStage: 1 });

// Compound indexes for common queries
startUpSchema.index({ sector: 1, stage: 1 });
startUpSchema.index({ location: 1, sector: 1 });
startUpSchema.index({ stage: 1, fundingAsk: -1 });
startUpSchema.index({ sector: 1, fundingAsk: -1 });
startUpSchema.index({ createdAt: -1, stage: 1 });

// Text index for search functionality
startUpSchema.index({
	company: "text",
	tagline: "text",
	description: "text",
	briefIntroduction: "text",
	sector: "text",
	industryType: "text",
});

export const StartUpModel = models.StartUps || model("StartUps", startUpSchema);
