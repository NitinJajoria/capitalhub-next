"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./ResetPasswordModal.module.scss";
import { RiCloseLine as X } from "react-icons/ri";
import { sendOTP, verifyOTP, postResetPaswordLink } from "@/services/user";
import { toast } from "react-hot-toast";
import Image from "next/image";

export default function ResetPasswordModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("+91");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [orderId, setOrderId] = useState("");
  const inputRefs = useRef([]);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (step === 2 && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [step]);

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== "" && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleSendOTP = async () => {
    try {
      const response = await sendOTP(phoneNumber);
      setOrderId(response?.orderId);
      setStep(2);
      toast.success("OTP sent successfully to your phone number.");
    } catch (error) {
      toast.error("Failed to send OTP. Please try again.");
    }
  };

  const handleResetPassword = async () => {
    try {
      setIsResetting(true);
      const verificationCode = otp.join("");
      const res = await verifyOTP({ otp: verificationCode, orderId, phoneNumber });

      if (res.isOTPVerified) {
        await postResetPaswordLink({ phoneNumber, password });
        toast.success("Password reset successful!");
        onClose();
      } else {
        toast.error("Incorrect OTP. Please try again.");
      }
    } catch (error) {
      toast.error("Incorrect OTP. Please try again.");
    } finally {
      setIsResetting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modalContent}>
        <button onClick={onClose} className={styles.closeBtn}>
          <X size={30} />
        </button>

        {step === 1 ? (
          <>
            <h2>Reset Password</h2>
            <p>Enter your phone number to reset password.</p>
            <input
              type="text"
              placeholder="Mobile Number"
              value={phoneNumber}
              onChange={(e) => {
                const formattedValue = e.target.value.replace(/\D/g, "").slice(0, 12);
                setPhoneNumber(`+91${formattedValue.replace("+91", "")}`);
              }}
              maxLength={13}
            />
            <button onClick={handleSendOTP} className={styles.verifyBtn}>
              Send OTP
            </button>
          </>
        ) : (
          <>
            <h2>Enter New Password</h2>
            <input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p>Enter the verification code sent to your phone.</p>

            <div className={styles.otpInputs}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength="1"
                  className={styles.otpInput}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                />
              ))}
            </div>

            <button onClick={handleResetPassword} className={styles.verifyBtn} disabled={isResetting}>
              {isResetting ? "Verifying..." : "Reset Password"}
            </button>
          </>
        )}

        <Image src="/images/otpBanner.png" alt="Reset Password" width={300} height={300} className={styles.otpImage} />
      </div>
    </div>
  );
}