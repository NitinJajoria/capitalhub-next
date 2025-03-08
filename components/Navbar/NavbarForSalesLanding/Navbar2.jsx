"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import Logo from "@/public/Images/Logo.png";
import HambergerIcon from "@/public/Images/Hamberger.svg";
import { setThemeColor } from "@/utils/setThemeColor";
import "./navbar2.scss";

function Navbar() {
  const [clicked, setClicked] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const pathname = usePathname(); // Get current path

  useEffect(() => {
    setThemeColor();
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

  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const isLoggedInLocal = typeof window !== "undefined" && localStorage.getItem("isLoggedIn");

  return (
    <>
      <div className={`navbar-container2 ${isScrolling ? "scrolled" : ""}`}>
        <div className="navbar-logo">
          <div className="hamberger-logo">
            <div id="mobile" onClick={handleClick}>
              {clicked ? <RxCross2 size={"2rem"} className="i" /> : <Image src={HambergerIcon} alt="hamburger" />}
            </div>
          </div>
          <div className="log">
            <Link href="/" className="logo">
              <Image src={Logo} alt="logo" priority />
            </Link>
          </div>
        </div>

        <div className={`navbar-items ${clicked ? "active" : ""}`}>
          <ul id="navbar" className={clicked ? "active" : ""}>
            {[
              { label: "Home", path: "/" },
              { label: "About Us", path: "/about" },
              { label: "Contact Us", path: "/contactus" },
              { label: "Investor", path: "/investor" },
              { label: "Start Up", path: "/startup" },
            ].map((item) => (
              <li key={item.path}>
                <Link href={item.path} className={pathname === item.path ? "active" : ""}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="login-btn-container">
          <button className="login-btn" id="btn-461">
            {loggedInUser && isLoggedInLocal ? `${loggedInUser.firstName} ${loggedInUser.lastName}` : "Login"}
          </button>
          <button className="login-btn" id="btn-460">
            {loggedInUser && isLoggedInLocal ? loggedInUser.firstName : "Login"}
          </button>
        </div>
      </div>

      <div className={`navbar-items-wrapper ${clicked ? "active" : ""}`}>
        <div className="navbar-logo">
          <div className="hamberger-logo">
            <div id="mobile" onClick={handleClick}>
              {clicked ? <RxCross2 size={"2rem"} className="i" /> : <Image src={HambergerIcon} alt="hamburger" />}
            </div>
          </div>
          <div className="log">
            <Link href="/" className="logo">
              <Image src={Logo} alt="logo" priority />
            </Link>
          </div>
        </div>

        <ul id="navbar-wrapper" className={clicked ? "active" : ""}>
          {[
            { label: "Home", path: "/" },
            { label: "About Us", path: "/about" },
            { label: "Contact Us", path: "/contactus" },
            { label: "Investor", path: "/investor" },
            { label: "Start Up", path: "/startup" },
          ].map((item) => (
            <li key={item.path}>
              <Link href={item.path} className={pathname === item.path ? "active" : ""}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Navbar;
