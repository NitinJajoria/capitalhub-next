import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRequestEmailOtp } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";
import googleLogo from "@/public/Images/logo/google.svg";
import Image from "next/image";
import EmailOtpModal from "@/components/Auth/EmailOtpModal";

const emailSchema = z.object({
	email: z.string().email("Enter a valid email"),
});

const SignupTabs = ({ userType, avatarDataUrl, onStartOnboarding }) => {
	const [activeTab, setActiveTab] = useState("google");
	const router = useRouter();
	const { data: session, status } = useSession();
	const { mutate: requestOtp, isPending: requestingOtp } = useRequestEmailOtp();
	const [otpOpen, setOtpOpen] = useState(false);
	const [wizardOpen, setWizardOpen] = useState(false);
	const [emailForOtp, setEmailForOtp] = useState("");
	const [prefill, setPrefill] = useState({});

	const {
		register: registerField,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(emailSchema),
		defaultValues: { email: "" },
	});

	// Email flow: request OTP, then open OTP modal
	const onSubmit = ({ email }) => {
		requestOtp(
			{ email },
			{
				onSuccess: () => {
					setEmailForOtp(email);
					setOtpOpen(true);
				},
				onError: (err) => toast.error(err.message || "Failed to send OTP"),
			}
		);
	};

	const handleGoogleSignup = async () => {
		await signIn("google", { redirect: false });
	};

	// Handle Google authentication success
	useEffect(() => {
		if (status === "authenticated" && session?.user) {
			const { name, email } = session.user;
			const [firstName = "", lastName = ""] = (name || "").split(" ");
			
			// Set prefill data for when verification is complete
			setPrefill({
				firstName,
				lastName,
				email,
				oauthProvider: "google",
				oauthId: session.user.id,
			});
			
			// Set email for OTP verification
			setEmailForOtp(email);
			
			// Open OTP modal for Google signup verification
			setOtpOpen(true);
		}
	}, [status, session]);

	// Registration is now handled by the parent after onboarding steps

	return (
		<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
			<TabsList className="max-w-80 mx-auto grid grid-cols-2 mb-6 bg-slate-100 dark:bg-slate-800 rounded-full">
				<TabsTrigger
					value="google"
					className={`rounded-full cursor-pointer ${
						userType === "investor"
							? "data-[state=active]:bg-lime-400 data-[state=active]:text-black"
							: "data-[state=active]:bg-orange-500 data-[state=active]:text-white"
					}`}
				>
					Google
				</TabsTrigger>
				<TabsTrigger
					value="email"
					className={`rounded-full cursor-pointer ${
						userType === "investor"
							? "data-[state=active]:bg-lime-400 data-[state=active]:text-black"
							: "data-[state=active]:bg-orange-500 data-[state=active]:text-white"
					}`}
				>
					Email
				</TabsTrigger>
			</TabsList>

			<TabsContent value="google" className="space-y-4">
				<div className="text-center space-y-6">
					<p className="text-sm text-white">
						Sign up quickly and securely with your Google account
					</p>
					<Button
						type="button"
						variant="outline"
						className="w-fit mx-auto flex items-center justify-center gap-2 rounded-full border shadow-md cursor-pointer"
						onClick={handleGoogleSignup}
					>
						<Image src={googleLogo} alt="Google logo" width={24} height={24} />
						Sign up with Google
					</Button>
					<p className="text-xs text-white">
						Use Google for faster and verified registration
					</p>
				</div>
			</TabsContent>

			<TabsContent value="email" className="space-y-4">
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="flex flex-col items-center space-y-4"
				>
					<div className="w-full space-y-3">
						<label htmlFor="email" className="text-sm font-medium">
							Email
						</label>
						<Input
							id="email"
							type="email"
							placeholder="name@example.com"
							{...registerField("email")}
							className={errors.email ? "border-red-500" : ""}
						/>
						{errors.email && (
							<p className="text-red-500 text-xs">{errors.email.message}</p>
						)}
					</div>
					<Button
						type="submit"
						className={`w-fit mx-auto ${
							userType === "investor"
								? "bg-lime-400 text-black"
								: "bg-orange-500 text-white"
						}  rounded-full px-6 py-2 cursor-pointer`}
						disabled={requestingOtp}
					>
						{requestingOtp ? "Sending code..." : "Continue with email"}
					</Button>
				</form>

				<EmailOtpModal
					open={otpOpen}
					onClose={() => setOtpOpen(false)}
					email={emailForOtp}
					onResend={() => onSubmit({ email: emailForOtp })}
					onVerified={() => {
						try {
							localStorage.setItem("onboarding_role", userType);
							if (avatarDataUrl)
								localStorage.setItem("onboarding_avatar", avatarDataUrl);
						} catch {}
						
						// Use prefill data if available (Google signup), otherwise just email (email signup)
						const signupData = Object.keys(prefill).length > 0 
							? prefill 
							: { email: emailForOtp };
							
						if (typeof onStartOnboarding === "function") {
							onStartOnboarding(signupData);
						}
						
						// Clear prefill data after use
						setPrefill({});
					}}
				/>
			</TabsContent>
		</Tabs>
	);
};

export default SignupTabs;
