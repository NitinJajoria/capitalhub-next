import mongoose, { Schema } from "mongoose";

/**
 * Account collection
 * Centralized store for OAuth provider tokens (Google, LinkedIn)
 * Shared between NextAuth (Web) and Flutter (Mobile)
 */

const accountSchema = new Schema(
	{
		// Linked user reference
		userId: {
			type: Schema.Types.ObjectId,
			ref: "Users",
			required: true,
			index: true,
		},

		// OAuth provider details
		provider: {
			type: String,
			enum: ["google", "linkedin"],
			required: true,
		},
		providerAccountId: {
			type: String, // Google sub or LinkedIn ID
			required: true,
			index: true,
		},

		// Token details
		access_token: { type: String },
		refresh_token: { type: String },
		id_token: { type: String },
		token_type: { type: String },
		scope: { type: String },
		expires_at: { type: Date },

		// LinkedIn specific field
		session_state: { type: String },

		// Track last token refresh/sync
		lastSyncedAt: { type: Date, default: Date.now },
	},
	{ timestamps: true }
);

// ✅ Indexes for optimized lookups
accountSchema.index({ provider: 1, providerAccountId: 1 }, { unique: true });
accountSchema.index({ userId: 1, provider: 1 });

// ✅ Instance Methods

/** Update tokens after refresh */
accountSchema.methods.updateTokens = async function (tokens = {}) {
	this.access_token = tokens.access_token || this.access_token;
	this.refresh_token = tokens.refresh_token || this.refresh_token;
	this.id_token = tokens.id_token || this.id_token;
	this.expires_at =
		tokens.expires_at ||
		new Date(Date.now() + (tokens.expires_in || 3600) * 1000);
	this.lastSyncedAt = new Date();
	return this.save();
};

/** Check if the token has expired */
accountSchema.methods.isExpired = function () {
	return !this.expires_at || this.expires_at < new Date();
};

// ✅ Static helper
accountSchema.statics.findByUserAndProvider = function (userId, provider) {
	return this.findOne({ userId, provider });
};

export const AccountModel =
	mongoose.models.Accounts || mongoose.model("Accounts", accountSchema);
