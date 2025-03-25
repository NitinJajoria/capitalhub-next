"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaLinkedin } from "react-icons/fa";
import styles from "./LinkedInLogin.module.scss"; // Import styles

const LinkedInLogin = ({ setError }) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLinkedInLogin = () => {
    setIsLoading(true);
    const clientId = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID;
    const redirectUri = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI;

    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&scope=r_liteprofile%20r_emailaddress%20w_member_social`;

    window.location.href = authUrl;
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
      const response = await fetch("/api/auth/linkedin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();
      if (data.success) {
        localStorage.setItem("accessToken", data.token);
        router.push("/dashboard");
      }
    } catch (error) {
      setError("LinkedIn login failed.");
    }
  };

  return (
    <button className={styles.linkedinButton} onClick={handleLinkedInLogin} disabled={isLoading}>
      {isLoading ? <div className={styles.spinner}></div> : <FaLinkedin size={24} />}
    </button>
  );
};

export default LinkedInLogin;
