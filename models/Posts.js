import { Schema, model, models } from "mongoose";

const commentSchema = new Schema(
	{
		user: {
			type: Schema.Types.ObjectId,
			ref: "Users",
			required: true,
		},
		text: String,
		likes: [
			{
				type: Schema.Types.ObjectId,
				ref: "Users",
			},
		],
	},
	{
		timestamps: true,
	}
);

const pollOptionsSchema = new Schema({
	option: {
		type: String
	},
	votes: [{
		type: Schema.Types.ObjectId,
		ref: "Users"
	}]
});

const postSchema = new Schema(
	{
		category: {
			type: String,
			// required: true,
		},
		description: String,
		user: {
			type: Schema.Types.ObjectId,
			ref: "Users",
			required: true,
		},
		image: String,
		images: {
			type: Array,
		},
		video: String,
		documentName: String,
		documentUrl: String,
		likes: [
			{
				type: Schema.Types.ObjectId,
				ref: "Users",
			},
		],
		comments: [commentSchema],
		resharedPostId: {
			type: Schema.Types.ObjectId,
			ref: "Posts",
		},
		resharedCount: {
			type: Number,
		},
		postType: {
			type: String,
			default: "public"
		},
		pollOptions: [pollOptionsSchema],
		allow_multiple_answers: {
			type: Boolean,
			default: true
		},
		communityId: {
			type: Schema.Types.ObjectId,
			ref: "NewCommunities"
		},
		tractionUpdate: {
			update: [{
				date: { type: String, default: "" },
				revenue: { type: Number, default: 0 },
				users: { type: Number, default: 0 },
			}],
			allUsers: { type: Number, default: 0 },
		},
		readinessUpdate: {
			type: {
				type: String,
				enum: ['startup', 'team', 'business', 'all'],
				default: 'all'
			},
			startup: {
				clearProblemStatement: String,
				minimumViableProduct: String,
				definedTargetMarket: String,
				marketResearchValidation: String,
				clearRevenueModel: String,
				readinessLevel: Number,
				readinessDescription: String,
				readinessDate: String
			},
			team: {
				completeFoundingTeam: String,
				relevantIndustryExperience: String,
				definedRolesResponsibilities: String,
				advisorsAndMentors: String,
				hiringAndScalingPlan: String,
				readinessLevel: Number,
				readinessDescription: String,
				readinessDate: String
			},
			business: {
				detailedBusinessPlan: String,
				keyMetricsForSuccess: String,
				financialProjections: String,
				keyPartnershipsResources: String,
				clearCompetitiveAdvantage: String,
				readinessLevel: Number,
				readinessDescription: String,
				readinessDate: String
			}
		}
	},
	{
		timestamps: true,
	}
);

export const PostModel = models.Posts || model("Posts", postSchema);