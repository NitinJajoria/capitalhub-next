"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { googleLoginAPI } from "@/lib/Services/user"; 
import styles from "./GoogleLogin.module.scss";

const GoogleLoginButton = ({ setError }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      const redirectUri = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI;

      const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
      authUrl.searchParams.append("client_id", clientId);
      authUrl.searchParams.append("redirect_uri", redirectUri);
      authUrl.searchParams.append("response_type", "code");
      authUrl.searchParams.append("access_type", "offline");
      authUrl.searchParams.append("prompt", "consent");
      authUrl.searchParams.append(
        "scope",
        "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email"
      );

      window.location.href = authUrl.toString();
    } catch (error) {
      console.error("Error initiating Google login:", error);
      setError("Failed to initiate Google login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");

    if (code) {
      exchangeCodeForTokens(code);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const exchangeCodeForTokens = async (code) => {
    try {
      const response = await googleLoginAPI({ code });

      if (response?.status === 200) {
        localStorage.setItem("accessToken", response.token);
        localStorage.setItem("isLoggedIn", "true");

        router.push("/dashboard"); // Redirect to Dashboard after login
      }
    } catch (error) {
      setError("Google login failed. Please try again.");
    }
  };

  return (
    <button className={styles.googleLoginBtn} onClick={handleGoogleLogin} disabled={loading}>
      {loading ? (
        <span className={styles.loadingSpinner}></span>
      ) : (
        <Image src="/icons/google-icon.svg" alt="Google logo" width={24} height={24} />
      )}
    </button>
  );
};

export default GoogleLoginButton;
