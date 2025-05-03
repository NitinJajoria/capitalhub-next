"use client";

import Image from "next/image";
import Link from "next/link";
import { CgProfile } from "react-icons/cg";
import { LuLink } from "react-icons/lu";
import { GiTakeMyMoney } from "react-icons/gi";
import { FaShareAlt } from "react-icons/fa";
import { IoCalendarNumber } from "react-icons/io5";
import { BsPiggyBankFill } from "react-icons/bs";
import { RiFundsLine } from "react-icons/ri";
import styles from "./process.module.scss";

// Step Data for Navigation
const steps = [
  { icon: CgProfile, text: "Create Profile", img: "/Images/HomeStartup/1.png", className: "step1" },
  { icon: LuLink, text: "Create OneLink", img: "/Images/HomeStartup/2.png", className: "step2" },
  { icon: GiTakeMyMoney, text: "Investors", img: "/Images/HomeStartup/3.png", className: "step3" },
  { icon: FaShareAlt, text: "Share OneLink", img: "/Images/HomeStartup/4.png", className: "step4" },
  { icon: IoCalendarNumber, text: "Schedule", img: "/Images/HomeStartup/5.png", className: "step5" },
  { icon: BsPiggyBankFill, text: "Negotiate", img: "/Images/HomeStartup/6.png", className: "step6" },
  { icon: RiFundsLine, text: "Funds", img: "/Images/HomeStartup/7.png", className: "step7" },
];

// Process Steps Data
const processSteps = [
  {
    number: "1",
    title: "Create profile seamlessly",
    desc: "Set up your startup profile in just a few minutes with our user-friendly interface. Provide key details about your startup to attract the right investors.",
    img: "/Images/HomeStartup/Rectangle1.png",
  },
  {
    number: "2",
    title: "Create OneLink",
    desc: "Generate a comprehensive link that includes all your essential documents, team details, and more. Make it easy for investors to access and review your startup information in one place.",
    img: "/Images/HomeStartup/Rectangle2.png",
  },
  {
    number: "3",
    title: "Search for Investors",
    desc: "Use advanced filters to find investors who are specifically interested in your industry and stage of growth. Save time by connecting with the most relevant investors for your startup.",
    img: "/Images/HomeStartup/Rectangle3.png",
  },
  {
    number: "4",
    title: "Introduce and Share OneLink",
    desc: "Share your One Link with potential investors via email or direct messaging on the platform. Ensure investors have all the information they need to evaluate your startup.",
    img: "/Images/HomeStartup/Rectangle4.png",
  },
  {
    number: "5",
    title: "Schedule an appointment",
    desc: "Easily set up meetings with interested investors through our integrated scheduling tool. Coordinate and confirm appointments without the hassle of back-and-forth emails.",
    img: "/Images/HomeStartup/Rectangle5.png",
  },
  {
    number: "6",
    title: "Negotiate and Sign Agreement via iSafe",
    desc: "Finalise deals with investors using secure and straightforward iSafe agreements. Streamline the negotiation process and ensure all parties are on the same page.",
    img: "/Images/HomeStartup/Rectangle6.png",
  },
  {
    number: "7",
    title: "Raise and Receive Funds Directly",
    desc: "Secure the necessary funding and receive investments directly through the platform. Monitor the progress of your fundraising efforts and manage funds efficiently.",
    img: "/Images/HomeStartup/Rectangle7.png",
  },
];

export default function ProcessPage() {
  return (
    <div className={styles.processContainer}>
      <h1 className={styles.title}>Raise angel investments in just seven steps</h1>

      {/* Steps Navigation */}
      <div className={styles.stepsContainer}>
        {steps.map((step, index) => (
          <div key={index} className={`${styles.step} ${styles[step.className]}`}>
            <div className={styles.stepIcon}>
              <step.icon className={styles.icon} />
            </div>
            <h2 className={styles.stepText}>{step.text}</h2>
          </div>
        ))}
      </div>

      {/* Process Sections */}
      <div className={styles.contentContainer}>
        {processSteps.map((step, index) => (
          <div key={index} className={`${styles.contentSection} ${index % 2 === 0 ? styles.reverse : ""}`}>
            <div className={styles.imageContent}>
              <Image src={step.img} alt={step.title} width={500} height={300} />
            </div>
            <div className={styles.textContent}>
              <div className={styles.headProNumber}>
                <h1>{step.title}</h1>
              </div>
              <p>{step.desc}</p>
              <Link href="/signup" className={styles.learnMore}>Learn More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
