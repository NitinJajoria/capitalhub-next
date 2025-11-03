import { Schema, model, models } from "mongoose";

// MAIN INVESTOR SCHEMA
const investorSchema = new Schema(
	{
		// CORE IDENTITY & OWNERSHIP
		founderId: {
			type: Schema.Types.ObjectId,
			ref: "Users",
			required: true,
		},
		company: {
			type: String,
			required: true,
		},
		logo: {
			type: String,
			default:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1741674084/logoInv_vmsjjm.png",
		},

		// OneLink configuration
		onelink: {
			type: String,
			unique: true,
		},

		// COMPANY INFORMATION
		tagline: {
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
		location: {
			type: String,
		},
		sector: {
			type: String,
		},
		industry: {
			type: String,
		},

		// ORGANIZATION DETAILS
		startedAtDate: {
			type: String,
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

		affilitedPeople: [
			{
				memberId: {
					type: Schema.Types.ObjectId,
					ref: "Users",
				},
				role: String,
				description: String,
				startDate: String,
				endDate: String,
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

		// INVESTMENT CRITERIA & RANGE
		maximumInvest: {
			type: Number,
		},
		minimumInvest: {
			type: Number,
		},
		investmentRange: {
			type: String,
		},

		// INVESTMENT PHILOSOPHY & APPROACH
		investmentPhilosophy: {
			type: String,
		},

		// Detailed investment philosophy
		philosophy: {
			importanceOfManagement: String,
			roleAsAInvestor: String,
			founderAlmaMaterMatters: String,
			riskManagementInInvestments: String,
			guideOnSellingInvestments: String,
			timingInInvestmentDecisions: String,
			macroeconomicFactorsInfluenceInvestments: String,
			assessCompanyCompetitiveAdvantage: String,
			industryTrendsHoldInYourStrategy: String,
			evaluateCompanyGrowthPotential: String,
			weightGaveToTechnologicalInnovation: String,
		},

		// INVESTMENT FOCUS & PREFERENCES
		stage: {
			type: String,
		},
		investmentStage: {
			type: String,
		},

		sectorInterested: [
			{
				logo: String,
				name: String,
			},
		],

		sectorPreferences: [
			{
				type: String,
			},
		],

		// PORTFOLIO & INVESTMENTS
		portfolio: {
			type: String,
		},

		startupsInvested: [
			{
				name: String,
				description: String,
				logo: String,
				investedEquity: String,
				companyId: String,
				companyOnelink: String,
			},
		],

		myInterests: [
			{
				logo: String,
				name: String,
				ask: String,
				commitment: String,
				investedEquity: String,
				companyId: String,
				companyOnelink: String,
			},
		],

		pastInvestments: [
			{
				logo: String,
				name: String,
				description: String,
				companyId: String,
				companyOnelink: String,
			},
		],

		// INVESTMENT METRICS & TRACK RECORD
		previousExits: {
			type: String,
		},

		diversityMetrics: [
			{
				type: String,
			},
		],

		investmentSize: {
			type: String,
		},

		investorIdCount: [
			{
				type: String,
			},
		],

		// Color card metrics for dashboard display
		colorCard: {
			averageInvestment: String,
			total_investment: String,
			no_of_investments: String,
			minimumTicketsSize: String,
			maximumTicketsSize: String,
			seedRound: String,
		},

		// FINANCIAL INFORMATION
		revenue: [
			{
				year: Number,
				amount: Number,
			},
		],

		// CONTACT & SOCIAL
		socialLinks: {
			website: String,
			linkedin: String,
			twitter: String,
			instagram: String,
		},

		// MILESTONES & ACHIEVEMENTS
		milestones: [
			{
				type: Schema.Types.ObjectId,
				ref: "Milestones",
			},
		],

		// TECHNICAL & AI
		embedding: {
			type: [Number],
			default: [],
		},
	},
	{
		timestamps: true,
	}
);

// INDEXES FOR PERFORMANCE
investorSchema.index({ founderId: 1 });
investorSchema.index({ sector: 1 });
investorSchema.index({ stage: 1 });
investorSchema.index({ location: 1 });
investorSchema.index({ createdAt: -1 });

// Compound indexes
investorSchema.index({ sector: 1, stage: 1 });
investorSchema.index({ location: 1, sector: 1 });
investorSchema.index({ minimumInvest: 1, maximumInvest: 1 });

// Text index for search
investorSchema.index({
	company: "text",
	tagline: "text",
	description: "text",
	investmentPhilosophy: "text",
});

export const InvestorModel =
	models.Investors || model("Investors", investorSchema);
