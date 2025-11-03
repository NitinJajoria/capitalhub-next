import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useAuthStore } from "@/store/authStore";

// Hook for user registration
export const useRegister = () => {
    return useMutation({
        mutationFn: async (userData) => {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });

			if (!response.ok) {
				const error = await response.json();
				throw new Error(error.message || "Registration failed");
			}

			return response.json();
		},
	});
};

// Hook for user login (handles both NextAuth and JWT flows)
export const useLogin = () => {
	const { setAuth } = useAuthStore();

	return useMutation({
		mutationFn: async ({ identifier, password, isMobile = false }) => {
			// For web flow, try NextAuth first
			if (!isMobile) {
				const result = await signIn("credentials", {
					redirect: false,
					identifier,
					password,
				});

				if (!result.error) {
					return { success: true };
				}

				// If NextAuth fails and we need to support mobile flow as fallback
				if (result.error) {
					throw new Error(result.error);
				}
			}

			// For mobile flow, use JWT authentication
			const response = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ identifier, password }),
			});

			if (!response.ok) {
				const error = await response.json();
				throw new Error(error.message || "Login failed");
			}

			const data = await response.json();

			// Store JWT token and user data in Zustand store
			if (data.token && data.user) {
				setAuth(data.token, data.user);
			}

			return data;
		},
	});
};

// Hook for Google authentication (handles both NextAuth and JWT flows)
export const useGoogleAuth = () => {
	const { setAuth } = useAuthStore();

	return useMutation({
		mutationFn: async ({ token, isMobile = false }) => {
			// For web flow, use NextAuth
			if (!isMobile) {
				const result = await signIn("google", { redirect: false });
				return { success: !result.error };
			}

			// For mobile flow, use JWT authentication
			const response = await fetch("/api/mobile/google-login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ token }),
			});

			if (!response.ok) {
				const error = await response.json();
				throw new Error(error.message || "Google authentication failed");
			}

			const data = await response.json();

			// Store JWT token and user data in Zustand store
			if (data.token && data.user) {
				setAuth(data.token, data.user);
			}

			return data;
		},
	});
};

// Hook for LinkedIn authentication (web only via NextAuth)
export const useLinkedInAuth = () => {
    return useMutation({
        mutationFn: async () => {
            const result = await signIn("linkedin", { redirect: false });
            return { success: !result.error };
        },
    });
};

// Hook for onboarding registration (no password, post-OTP or OAuth)
export const useOnboardRegister = () => {
    return useMutation({
        mutationFn: async (userData) => {
            const response = await fetch("/api/auth/register-onboard", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || "Registration failed");
            }

            return response.json();
        },
    });
};

// Email OTP: request OTP to be sent to user's email
export const useRequestEmailOtp = () => {
    return useMutation({
        mutationFn: async ({ email }) => {
            const response = await fetch("/api/auth/email-otp/request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || "Failed to send OTP");
            }

            return response.json();
        },
    });
};

// Email OTP: verify code entered by user
export const useVerifyEmailOtp = () => {
    return useMutation({
        mutationFn: async ({ email, code }) => {
            const response = await fetch("/api/auth/email-otp/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, code }),
            });

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || "Invalid or expired OTP");
            }

            return response.json();
        },
    });
};
