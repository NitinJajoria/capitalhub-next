import { Schema, model } from "mongoose";

// Collection sub-schema for saved posts
// const collectionSchema = new Schema(
// 	{
// 		name: { type: String, required: true },
// 		posts: [{ type: Schema.Types.ObjectId, ref: "Posts" }],
// 	},
// 	{ timestamps: true }
// );

// HELPER FUNCTIONS
// Function to generate random number for onelinkId
function generateRandomNumber() {
	return Math.floor(100000 + Math.random() * 900000).toString();
}

// Function to calculate total experience from experience array
function calculateTotalExperience(experiences) {
	if (!experiences || !experiences.length) return "0 years";

	let totalYears = 0;
	const currentDate = new Date();

	experiences.forEach((exp) => {
		if (exp.experienceDuration?.startYear) {
			const startDate = new Date(exp.experienceDuration.startYear);
			const endDate = exp.experienceDuration.endYear
				? new Date(exp.experienceDuration.endYear)
				: currentDate;

			const effectiveEndDate = endDate > currentDate ? currentDate : endDate;
			const years =
				(effectiveEndDate - startDate) / (1000 * 60 * 60 * 24 * 365.25);
			totalYears += Math.max(0, years);
		}
	});

	const roundedYears = Math.round(totalYears * 10) / 10;
	return `${roundedYears} ${roundedYears === 1 ? "year" : "years"}`;
}

// Function to get latest experience details
function getLatestExperienceDetails(experiences) {
	if (!experiences || !experiences.length) return null;

	const sortedExperiences = [...experiences].sort((a, b) => {
		const aEnd = a.experienceDuration?.endYear
			? new Date(a.experienceDuration.endYear)
			: new Date();
		const bEnd = b.experienceDuration?.endYear
			? new Date(b.experienceDuration.endYear)
			: new Date();
		return bEnd - aEnd;
	});

	const latest = sortedExperiences[0];
	return {
		company: latest.companyName || "",
		designation: latest.role || "",
	};
}

// MAIN USER SCHEMA
const userSchema = new Schema(
	{
		// CORE IDENTITY & PROFILE
		firstName: { type: String, trim: true },
		lastName: { type: String, trim: true },
		userName: { type: String, unique: true },
		email: {
			type: String,
			unique: true,
			required: true,
			trim: true,
			lowercase: true,
			match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
		},
		mobile: { type: String, trim: true },
		gender: {
			type: String,
			enum: ["Male", "Female", "Other"],
			default: "Male",
		},
		profilePicture: {
			type: String,
			default:
				"https://res.cloudinary.com/drjt9guif/image/upload/v1723448166/TheCapitalHub/startUps/logos/viprylq9wb7e4qx6u8dt.webp",
		},
		bio: { type: String, trim: true, maxlength: 500 },

		// Onelink configuration
		onelinkId: {
			type: String,
			default: generateRandomNumber,
			unique: true,
		},
		secretKey: { type: Number }, // 6-digit key to access oneLink profile

		// AUTHENTICATION & SECURITY
		password: { type: String, select: false },

		// ACCOUNT SETTINGS & PERMISSIONS
		account: {
			role: {
				type: String,
				enum: ["startup", "investor", "admin"],
				default: "startup",
			},
			type: {
				type: String,
				enum: ["founder", "employee", "vc", "student", "raw"],
			},
			status: {
				state: {
					type: String,
					enum: ["active", "inactive", "suspended", "pending_verification"],
					default: "active",
				},
				updatedAt: { type: Date, default: Date.now },
				reason: { type: String },
			},
			permissions: [{ type: String }], // For future RBAC expansion
		},

		// Top Voice badge
		isTopVoice: {
			status: { type: Boolean, default: false },
			expiry: { type: Date },
		},

		// PROFESSIONAL INFORMATION
		// (Auto-populated from experience array)
		company: { type: String, trim: true }, // Latest company from experience
		designation: { type: String, trim: true }, // Latest role from experience
		industry: { type: String, trim: true },
		location: { type: String, trim: true },
		yearsOfExperience: { type: String, default: "0 years" }, // Calculated

		// EXPERIENCE & EDUCATION
		experience: [
			{
				logo: String,
				companyName: String,
				location: String,
				experienceDuration: {
					startYear: Date,
					endYear: Date, // null if currently working
				},
				role: String,
				description: String,
			},
		],

		education: [
			{
				logo: String,
				schoolName: String,
				course: String,
				passoutYear: Date,
				location: String,
				description: String,
			},
		],

		// SOCIAL LINKS
		socialLinks: {
			website: { type: String, trim: true },
			twitter: { type: String, trim: true },
			facebook: { type: String, trim: true },
			instagram: { type: String, trim: true },
			linkedin: { type: String, trim: true },
			github: { type: String, trim: true },
		},

		// COMPANY ASSOCIATIONS
		// (References to Startup/Investor profiles)
		startup: { type: Schema.Types.ObjectId, ref: "StartUps" },
		investor: { type: Schema.Types.ObjectId, ref: "Investors" },

		// SUBSCRIPTION & BILLING
		subscription: {
			isSubscribed: { type: Boolean, default: false },
			isTrialUsed: { type: Boolean, default: false },
			startDate: { type: Date },
			endDate: { type: Date },
			renewalDate: { type: Date },
			status: {
				type: String,
				enum: ["active", "expired", "cancelled", "pending"],
				default: "pending",
			},
			type: {
				type: String,
				enum: ["Basic", "Standard", "Pro"],
				default: "Basic",
			},
		},

		// KYC & VERIFICATION
		kycDocuments: {
			aadharCard: { type: String },
			panCard: { type: String },
			verificationStatus: {
				type: String,
				enum: ["pending", "verified", "rejected"],
				default: "pending",
			},
			verifiedAt: Date,
		},

		// PLATFORM FEATURES
		// priorityDMPrice: { type: Number, default: 99, min: 0 },
		// Availability: { type: Schema.Types.Boolean, ref: "Availability" },

		// EXTERNAL INTEGRATIONS & REFERENCES
		// purchases: [{ type: Schema.Types.ObjectId, ref: "Payment" }],
		// achievements: [{ type: Schema.Types.ObjectId, ref: "Achievement" }],
		// events: [{ type: Schema.Types.ObjectId, ref: "Events" }],
		// webinars: [{ type: Schema.Types.ObjectId, ref: "Webinars" }],
		// pinnedChat: [{ type: Schema.Types.ObjectId, ref: "Chats" }],

		// POSTS & CONTENT MANAGEMENT
		// savedPosts: [collectionSchema], // Organized collections
		// featuredPosts: [{ type: Schema.Types.ObjectId, ref: "Posts" }],
		// companyUpdate: [{ type: Schema.Types.ObjectId, ref: "Posts" }],

		// CONNECTIONS & NETWORK
		// connections: [{ type: Schema.Types.ObjectId, ref: "Users" }],
		// connectionsSent: [{ type: Schema.Types.ObjectId, ref: "Users" }],
		// connectionsReceived: [{ type: Schema.Types.ObjectId, ref: "Users" }],
		// blockedUsers: [{ type: Schema.Types.ObjectId, ref: "Users" }],

		// SYSTEM & TRACKING
		fcm_token: { type: String }, // Firebase Cloud Messaging
		lastActive: { type: Date, default: Date.now },
		loginCount: { type: Number, default: 0 },
	},
	{
		timestamps: true,
	}
);

// MIDDLEWARE
// Pre-save middleware to update experience-related fields
userSchema.pre("save", function (next) {
	if (this.isModified("experience")) {
		this.yearsOfExperience = calculateTotalExperience(this.experience);

		const latestExp = getLatestExperienceDetails(this.experience);
		if (latestExp) {
			this.company = latestExp.company;
			this.designation = latestExp.designation;
		}
	}
	next();
});

// Post-update middleware to handle experience updates
userSchema.post(
	["findOneAndUpdate", "updateOne", "updateMany"],
	async function (doc) {
		const update = this.getUpdate();

		if (update && (update.$set?.experience || update.experience)) {
			const docToUpdate = await this.model.findOne(this.getQuery());

			if (docToUpdate && docToUpdate.experience) {
				const yearsExp = calculateTotalExperience(docToUpdate.experience);
				const latestExp = getLatestExperienceDetails(docToUpdate.experience);

				await this.model.updateOne(
					{ _id: docToUpdate._id },
					{
						$set: {
							yearsOfExperience: yearsExp,
							company: latestExp?.company || docToUpdate.company,
							designation: latestExp?.designation || docToUpdate.designation,
						},
					}
				);
			}
		}
	}
);

// VIRTUALS
userSchema.virtual("fullName").get(function () {
	return `${this.firstName || ""} ${this.lastName || ""}`.trim();
});

// INSTANCE METHODS
userSchema.methods.hasActiveSubscription = function () {
	return (
		this.subscription.isSubscribed &&
		this.subscription.status === "active" &&
		this.subscription.endDate > new Date()
	);
};

userSchema.methods.isVerified = function () {
	return this.kycDocuments?.verificationStatus === "verified";
};

// STATIC METHODS
userSchema.statics.findByRole = function (role) {
	return this.find({ "account.role": role });
};

// INDEXES FOR PERFORMANCE
// Single field indexes
userSchema.index({ email: 1 });
userSchema.index({ userName: 1 });
userSchema.index({ onelinkId: 1 });
userSchema.index({ "account.role": 1 });
userSchema.index({ "account.status.state": 1 });
userSchema.index({ "subscription.status": 1 });
userSchema.index({ createdAt: -1 });
userSchema.index({ lastActive: -1 });

// Compound indexes
userSchema.index({ email: 1, "account.status.state": 1 });
userSchema.index({ "account.role": 1, "subscription.status": 1 });

// Text index for search
userSchema.index({
	firstName: "text",
	lastName: "text",
	userName: "text",
	bio: "text",
	company: "text",
	designation: "text",
});

export const UserModel = model("Users", userSchema);
