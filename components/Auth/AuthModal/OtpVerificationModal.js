"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./OtpVerificationModal.module.scss";
import { RiCloseLine as X } from "react-icons/ri";
import { sendOTP } from "@/lib/Services/user";
import Image from "next/image";

export default function OtpVerificationModal({ 
  isOpen, setOpen, setShow, onClose, onVerify, inputValues, setOrderId 
}) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (isOpen && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [isOpen]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== "" && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = () => {
    if (otp.join("").length === 6) {
      onVerify(otp);
    } else {
      alert("Please enter a valid 6-digit OTP.");
    }
  };

  const handleOtpChange = async () => {
    try {
      const response = await sendOTP(inputValues.phoneNumber);
      setOrderId(response?.orderId);
      setOpen(true);
      setShow(true);
    } catch (error) {
      console.error("Error sending OTP:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modalContent}>
        <button onClick={onClose} className={styles.closeBtn}>
          <X size={30} />
        </button>
        <h2>Enter verification code</h2>
        <p>We have just sent a verification code to your mobile number.</p>

        <div className={styles.otpInputs}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength="1"
              className={styles.otpInput}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
            />
          ))}
        </div>

        <div className={styles.actionButtons}>
          <button onClick={handleOtpChange} className={styles.resendBtn}>
            Send the code again
          </button>
          <button onClick={onClose} className={styles.changeNumberBtn}>
            Change phone number
          </button>
        </div>

        <button onClick={handleVerify} className={styles.verifyBtn}>
          Verify
        </button>

        <Image src="/images/otpBanner.png" alt="OTP Verification" width={300} height={300} className={styles.otpImage} />
      </div>
    </div>
  );
}
