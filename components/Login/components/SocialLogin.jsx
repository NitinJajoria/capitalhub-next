"use client";

import GoogleButton from "@/components/Auth/GoogleButton";
import LinkedInButton from "@/components/Auth/LinkedInButton";

const SocialLogin = ({ handleGoogleSignIn }) => {
	return (
		<div className="mb-6">
			<p className="text-center text-slate-600 dark:text-white mb-4">
				Login using social networks
			</p>

			<div className="flex items-center justify-center gap-4 mb-6">
				<GoogleButton callbackUrl="/auth/check-user-type" />
				<LinkedInButton callbackUrl="/auth/check-user-type" />
			</div>

			<div className="flex items-center justify-center my-6">
				<span className="px-4 text-sm text-slate-500 dark:text-white">
					Or login with username/email
				</span>
			</div>
		</div>
	);
};

export default SocialLogin;
