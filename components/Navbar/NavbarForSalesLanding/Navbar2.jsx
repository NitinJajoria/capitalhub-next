"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import Logo from "@/public/Images/Logo.png"
import styles from "./navbar2.module.scss"; // Import styles

export default function Navbar() {
  const [clicked, setClicked] = useState(false);
  const [selectedLink, setSelectedLink] = useState("home");
  const [isScrolling, setIsScrolling] = useState(false);

  const router = useRouter();

  const loggedInUser = useSelector((state) => state.user?.loggedInUser);
  const isLoggedInLocal = typeof window !== "undefined" ? localStorage.getItem("loggedInUser") : null;
  
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = () => {
    const scrollTop = window.pageYOffset;
    setIsScrolling(scrollTop > 0);
  };

  const handleClick = () => {
    setClicked(!clicked);
  };

  const handleLoginRedirect = () => {
    if (!isLoggedInLocal || !loggedInUser) {
      router.push("/login");
    } else {
      loggedInUser.isInvestor ? router.push("/investor/home") : router.push("/home");
    }
  };

  return (
    <>
      <div className={`${styles.navbarContainer} ${isScrolling ? styles.scrolled : ""}`}>
        <div className={styles.navbarLogo}>
          {/* Mobile Hamburger Icon */}
          <div className={styles.hamburgerIcon} onClick={handleClick}>
            {clicked ? <RxCross2 size={"2rem"} /> : <Image src="/icons/hamburger.svg" alt="menu" width={30} height={30} />}
          </div>

          {/* Logo */}
          <div className={styles.logo}>
            <Link href="/">
              <Image src={Logo} alt="Capital Hub Logo" width={150} height={50} />
            </Link>
          </div>
        </div>

        {/* Navigation Links */}
        <div className={`${styles.navbarItems} ${clicked ? styles.active : ""}`}>
          <ul>
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Contact Us", path: "/contactus" },
              { name: "Investor", path: "/investor" },
              { name: "Start Up", path: "/start-up" },
              { name: "Blog", path: "/blog" }
            ].map((item, index) => (
              <li key={index}>
                <Link href={item.path} className={selectedLink === item.name.toLowerCase() ? styles.active : ""} onClick={() => setSelectedLink(item.name.toLowerCase())}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Login Buttons */}
        <div className={styles.loginBtnContainer}>
          <button className={styles.loginBtn} onClick={handleLoginRedirect}>
            {loggedInUser && isLoggedInLocal ? `${loggedInUser.firstName} ${loggedInUser.lastName}` : "Login"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Wrapper */}
      <div className={`${styles.navbarItemsWrapper} ${clicked ? styles.active : ""}`}>
        <ul>
          {[
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
            { name: "Contact Us", path: "/contactus" },
            { name: "Investor", path: "/investor" },
            { name: "Start Up", path: "/start-up" },
            { name: "Blog", path: "/blog" }
          ].map((item, index) => (
            <li key={index}>
              <Link href={item.path} className={selectedLink === item.name.toLowerCase() ? styles.active : ""} onClick={() => setSelectedLink(item.name.toLowerCase())}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
