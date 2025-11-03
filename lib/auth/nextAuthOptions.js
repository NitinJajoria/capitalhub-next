import { UserModel } from "@/models/User";
import { AccountModel } from "@/models/Accounts";
import connectToDatabase from "@/lib/mongoose";
import bcrypt from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import LinkedInProvider from "next-auth/providers/linkedin";

export const authOptions = {
	providers: [
		CredentialsProvider({
			name: "credentials",
			credentials: {
				identifier: { label: "Email or Username", type: "text" },
				password: { label: "Password", type: "password" },
			},
			async authorize({ identifier, password }) {
				if (!identifier || !password) throw new Error("Missing credentials");

				// Ensure database connection
				await connectToDatabase();

				const user = await UserModel.findOne({
					$or: [{ email: identifier.toLowerCase() }, { userName: identifier }],
				}).select("+password");

				if (!user) throw new Error("User not found");

				const validPassword = await bcrypt.compare(password, user.password);
				if (!validPassword) throw new Error("Invalid credentials");

				if (!user.account?.role) throw new Error("Role not assigned");

				return {
					id: user._id.toString(),
					role: user.account.role,
					email: user.email,
					name: `${user.firstName} ${user.lastName}`,
					image: user.profilePicture,
				};
			},
		}),

		GoogleProvider({
			clientId: process.env.NEXT_PUBLIC_REACT_APP_GOOGLE_CLIENT_ID,
			clientSecret: process.env.REACT_APP_GOOGLE_CLIENT_SECRET,
			authorization: {
				params: {
					prompt: "consent",
					access_type: "offline",
					response_type: "code",
					scope:
						"openid email profile https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
				},
			},
			allowDangerousEmailAccountLinking: true,
		}),

		LinkedInProvider({
			clientId: process.env.REACT_APP_LINKEDIN_CLIENT_ID,
			clientSecret: process.env.REACT_APP_LINKEDIN_CLIENT_SECRET,
			authorization: {
				params: {
					scope: "openid profile email",
				},
			},
			allowDangerousEmailAccountLinking: true,
		}),
	],

	callbacks: {
		async signIn({ user, account, profile }) {
			if (account?.provider === "credentials") return true;

			// Ensure database connection
			await connectToDatabase();

			const email = profile?.email;
			if (!email) throw new Error("No email returned from provider");

			const existingUser = await UserModel.findOne({ email });
			if (!existingUser)
				throw new Error("Account not found. Please sign up using email first.");

			if (!existingUser.account?.role)
				throw new Error("Role not assigned. Contact support.");

			// ✅ Save or update tokens in Accounts collection
			const existingAccount = await AccountModel.findOne({
				provider: account.provider,
				providerAccountId: account.providerAccountId,
			});

			const tokenData = {
				userId: existingUser._id,
				provider: account.provider,
				providerAccountId: account.providerAccountId,
				access_token: account.access_token,
				refresh_token: account.refresh_token,
				id_token: account.id_token,
				scope: account.scope,
				token_type: account.token_type,
				session_state: account.session_state,
				expires_at: account.expires_at
					? new Date(account.expires_at * 1000)
					: null,
			};

			if (existingAccount) {
				await AccountModel.updateOne(
					{ _id: existingAccount._id },
					{ $set: tokenData }
				);
			} else {
				await AccountModel.create(tokenData);
			}

			user.id = existingUser._id;
			user.role = existingUser.account.role;

			return true;
		},

		async jwt({ token, user }) {
			if (user) {
				token.id = user.id;
				token.role = user.role;
			}
			return token;
		},

		async session({ session, token }) {
			session.user.id = token.id;
			session.user.role = token.role;
			return session;
		},
	},

	pages: {
		signIn: "/login",
		error: "/login?error=true",
	},

	session: {
		strategy: "jwt",
		maxAge: 30 * 24 * 60 * 60, // 30 days
	},

	secret: process.env.NEXTAUTH_SECRET,
	debug: process.env.NODE_ENV === "development",
};
