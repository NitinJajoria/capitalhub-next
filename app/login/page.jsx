"use client";

import React, { useState } from "react";
import styles from "./login.module.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/store/features/user/userSlice";
import { toast, Toaster } from "react-hot-toast";
import OtpVerificationModal from "@/components/Auth/AuthModal/OtpVerificationModal";
import { sendOTP, verifyOTP, postUserLogin } from "@/lib/Services/user";

export default function Login() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [isMobileLogin, setIsMobileLogin] = useState(true);
  const [isInvestorSelected, setIsInvestorSelected] = useState(false);
  const [inputValues, setInputValues] = useState({
    usernameOrEmail: "",
    password: "",
    phoneNumber: "+91", // ✅ Fixed: Ensure phone number starts with +91
  });

  // ✅ Google Login Function
  const handleGoogleLogin = () => {
    const googleAuthUrl = process.env.NEXT_PUBLIC_GOOGLE_AUTH_URL;
    if (googleAuthUrl) {
      window.location.href = googleAuthUrl;
    } else {
      toast.error("Google authentication URL is not set.");
    }
  };

  // ✅ Handle Form Submission
  const handleFormSubmit = async (event) => {
    event.preventDefault();
    
    if (isMobileLogin) {
      // ✅ Fixed: Ensure the phone number format is correct
      if (!/^\+91\d{10}$/.test(inputValues.phoneNumber)) {
        toast.error("Enter a valid 10-digit mobile number with +91 prefix");
        return;
      }
      try {
        const res = await sendOTP(inputValues.phoneNumber);
        if (res?.orderId) {
          setOrderId(res.orderId);
          setShowOTPModal(true);
        } else {
          toast.error("Failed to send OTP. Try again later.");
        }
      } catch (error) {
        toast.error("Error sending OTP. Please try again.");
      }
    } else {
      try {
        setLoading(true);
        // ✅ Fixed: Correct payload structure
        const response = await postUserLogin({
          phoneNumber: inputValues.usernameOrEmail, // ✅ Ensure correct key is used
          password: inputValues.password,
        });

        if (response?.token) {
          localStorage.setItem("accessToken", response.token);
          dispatch(loginSuccess(response.user));

          // ✅ Fixed: Redirect user based on account type
          const redirectPath = isInvestorSelected ? "/investor/home" : "/home";
          router.push(redirectPath);
        } else {
          toast.error("Invalid login credentials.");
        }
      } catch (error) {
        toast.error("Invalid login credentials.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={styles.register_container}>
      <Toaster position="top-center" />

      {/* Left Column */}
      <div className={styles.register_container_left}>
        <Image src="/Images/Group 21.svg" alt="Register" width={200} height={100} />
        <h2>New Here?</h2>
        <p>Create an account here</p>
        <button className={styles.createAccountBtn} onClick={() => router.push("/signup")}>
          Create Account
        </button>
      </div>

      {/* Right Column */}
      <div className={styles.register_container_right}>
        <h1>Login to your account</h1>

        {/* ✅ Added: User Type Selection */}
        <div className={styles.userSelection}>
          <button 
            className={`${styles.userTypeBtn} ${!isInvestorSelected ? styles.active : ""}`} 
            onClick={() => setIsInvestorSelected(false)}
          >
            Startup
          </button>
          <button 
            className={`${styles.userTypeBtn} ${isInvestorSelected ? styles.active : ""}`} 
            onClick={() => setIsInvestorSelected(true)}
          >
            Investor
          </button>
        </div>

        {/* ✅ Google Login */}
        <button className={styles.googleBtn} onClick={handleGoogleLogin}>
          <Image src="/images/Group 22.svg" alt="Google" width={35} height={35} />
          Sign in with Google
        </button>

        <div className={styles.divider}>Or</div>

        {/* ✅ Toggle Login Method */}
        <button onClick={() => setIsMobileLogin(!isMobileLogin)}>
          {isMobileLogin ? "Use Email/Password" : "Use Mobile Number"}
        </button>

        {/* ✅ Login Form */}
        <form onSubmit={handleFormSubmit}>
          {isMobileLogin ? (
            <div>
              <label>Mobile Number</label>
              <input
                type="text"
                value={inputValues.phoneNumber}
                onChange={(e) => {
                  let rawValue = e.target.value.replace(/\D/g, "");
                  if (rawValue.startsWith("91")) rawValue = rawValue.slice(2);
                  setInputValues({ ...inputValues, phoneNumber: `+91${rawValue.slice(0, 10)}` });
                }}
                maxLength={13}
                placeholder="+91XXXXXXXXXX"
              />
            </div>
          ) : (
            <>
              <input
                placeholder="Username or Email"
                onChange={(e) => setInputValues({ ...inputValues, usernameOrEmail: e.target.value })}
                value={inputValues.usernameOrEmail}
              />
              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setInputValues({ ...inputValues, password: e.target.value })}
                value={inputValues.password}
              />
            </>
          )}

          <button type="submit">{loading ? "Logging in..." : isMobileLogin ? "Send OTP" : "Login"}</button>
        </form>

        {/* ✅ OTP Verification Modal */}
        <OtpVerificationModal
          isOpen={showOTPModal}
          setOpen={setShowOTPModal}
          onClose={() => setShowOTPModal(false)}
          onVerify={async (otp) => {
            try {
              // ✅ Fixed: Ensure `phoneNumber` is passed correctly
              const res = await verifyOTP({ otp, orderId, phoneNumber: inputValues.phoneNumber });
              if (res?.isOTPVerified) {
                router.push(isInvestorSelected ? "/investor/home" : "/home");
              } else {
                toast.error("Incorrect OTP");
              }
            } catch {
              toast.error("OTP verification failed");
            }
          }}
          phoneNumber={inputValues.phoneNumber}
          sendOTP={sendOTP}
        />
      </div>
    </div>
  );
}
