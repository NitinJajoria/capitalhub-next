import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";
import { toast } from "react-hot-toast";
import linkedInLogo from "@/public/Images/logo/linkedin.svg";
import Image from "next/image";
import { useState } from "react";

const LinkedInButton = ({ callbackUrl = "/auth/check-user-type", className = "" }) => {
	const [isPending, setIsPending] = useState(false);

	const handleLinkedInAuth = async () => {
		try {
			setIsPending(true);
			// LinkedIn is web-only in our implementation
			await signIn("linkedin", { callbackUrl });
		} catch (error) {
			console.error("LinkedIn auth error:", error);
			toast.error("LinkedIn authentication failed. Please try again.");
			setIsPending(false);
		}
	};

	return (
		<Button
			type="button"
			variant="default"
			className={`w-fit flex items-center justify-center gap-2 rounded-full border shadow-md cursor-pointer ${className}`}
			onClick={handleLinkedInAuth}
			disabled={isPending}
		>
			<Image src={linkedInLogo} alt="LinkedIn logo" width={24} height={24} />
			{isPending ? "Authenticating..." : "Sign in with LinkedIn"}
		</Button>
	);
};

export default LinkedInButton;
