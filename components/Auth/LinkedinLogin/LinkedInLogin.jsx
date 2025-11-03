"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { FaLinkedin } from "react-icons/fa";
import styles from "./LinkedInLogin.module.scss"; // Import styles

const LinkedInLogin = ({ setError, isMobile = false }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLinkedInLogin = async () => {
    if (isMobile) {
      // For mobile, show alert that LinkedIn should be implemented in mobile app
      alert("LinkedIn Sign In should be implemented in the mobile app");
      return;
    }

    setIsLoading(true);
    setError(""); // Clear any previous errors

    try {
      await signIn("linkedin", { 
        callbackUrl: "/auth/check-user-type",
        redirect: true 
      });
    } catch (error) {
      console.error("LinkedIn login error:", error);
      setError("LinkedIn login failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <button 
      className={styles.linkedinButton} 
      onClick={handleLinkedInLogin} 
      disabled={isLoading}
      type="button"
    >
      {isLoading ? <div className={styles.spinner}></div> : <FaLinkedin size={24} />}
    </button>
  );
};

export default LinkedInLogin;
