import Image from "next/image";
import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";
import { useGoogleAuth } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";
import googleLogo from "@/public/Images/logo/google.svg";

const GoogleButton = ({
	isMobile = false,
	callbackUrl = "/auth/check-user-type",
	className = "",
}) => {
	const { mutate: googleAuth, isPending } = useGoogleAuth();

	const handleGoogleAuth = async () => {
		if (isMobile) {
			// For mobile flow, we would handle this differently
			// This is a placeholder for mobile implementation
			googleAuth(
				{ token: "mobile-token-placeholder", isMobile: true },
				{
					onSuccess: (data) => {
						toast.success("Google authentication successful");
						window.location.href = callbackUrl;
					},
					onError: (error) => {
						toast.error(error.message || "Google authentication failed");
					},
				}
			);
		} else {
			// For web flow, use NextAuth
			await signIn("google", { callbackUrl });
		}
	};

	return (
		<Button
			type="button"
			variant="default"
			className={`w-fit flex items-center justify-center gap-2 rounded-full border shadow-md cursor-pointer ${className}`}
			onClick={handleGoogleAuth}
			disabled={isPending}
		>
			<Image src={googleLogo} alt="Google logo" width={24} height={24} />
			{isPending ? "Authenticating..." : "Sign in with Google"}
		</Button>
	);
};

export default GoogleButton;
