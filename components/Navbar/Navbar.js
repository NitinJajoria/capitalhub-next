"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {useRouter} from "next/navigation";
import { setThemeColor } from "../../utils/setThemeColor";

//styles
import "./navbar.scss";

// Redux
import { useSelector } from "react-redux";

//icons & images
import Logo from "../../public/Images/Logo.svg";
import { RxCross2 } from "react-icons/rx";
import HambergerIcon from "../../public/Images/Hamberger.svg";


function Navbar() {
  const [clicked, setClicked] = useState(false);
  const [selectedLink, setSelectedLink] = useState("home");
  const [isScrolling, setIsScrolling] = useState(false);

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

  // const handleMouseOver = () => {
  //   setHideDropDown(true);
  // };

  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const isLoggedInLocal = typeof window !== "undefined" 
  ? localStorage.getItem("isLoggedIn") 
  : null;
  

  const router = useRouter();

  const isLoggedIn = () => {
    if (!isLoggedInLocal || !loggedInUser) return router.push("/login");
    if (isLoggedInLocal.isInvestor === "true") {
      return router.push("/investor/home");
    } else {
      return router.push("/home");
    }
  };

  return (
    <div className="nav_bar_container">
      <div className="container nav_container">
        <nav className={`nav ${isScrolling ? "scrolling-nav" : ""}`}>
          <div className="hamberger_logo_login_container">
            <div className="logo_hamberger">
              <div id="mobile" onClick={handleClick}>
                {clicked ? (
                  <RxCross2 size={"2rem"} className="i" />
                ) : (
                  <Image src={HambergerIcon} alt="hamberger" />
                )}
              </div>
              <Link href="/" className="logo">
              <Image src={Logo} alt="bar" />
              </Link>
            </div>
            <div>
              <li>
                <button
                  // to="/signup"
                  className={"mobile_loginbtn"}
                  onClick={() => {
                    setSelectedLink("login");
                    isLoggedIn();
                  }}
                >
                  {loggedInUser && isLoggedInLocal ? (
                    <>{loggedInUser?.firstName}</>
                  ) : (
                    "Log in"
                  )}
                </button>
              </li>
            </div>
          </div>

          <div className={`navbar-items ${clicked ? "active" : ""}`}>
            <ul id="navbar" className={clicked ? "active" : ""}>
              <li>
                <Link
                  href="/about"
                  className={selectedLink === "about" ? "active" : ""}
                  onClick={() => setSelectedLink("about")}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contactus"
                  className={selectedLink === "contactus" ? "active" : ""}
                  onClick={() => setSelectedLink("contactus")}
                >
                  Contact Us
                </Link>
              </li>
              
              <li>
                <Link
                  href="/our-investor"
                  className={selectedLink === "investor" ? "active" : ""}
                  onClick={() => setSelectedLink("investor")}
                >
                  Investor
                </Link>
              </li>
              <li>
                <Link
                  href="/start-up"
                  className={selectedLink === "startup" ? "active" : ""}
                  onClick={() => setSelectedLink("startup")}
                >
                  StartUp
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className={selectedLink === "blog" ? "active" : ""}
                  onClick={() => setSelectedLink("blog")}
                >
                  Blog
                </Link>
              </li>
              <li>
                <button
                  className={"loginbtn"}
                  onClick={() => {
                    setSelectedLink("login");
                    isLoggedIn();
                  }}
                  style={{
                    fontSize: "14px",
                  }}
                >
                  {loggedInUser && isLoggedInLocal ? (
                    <>
                      {loggedInUser?.firstName} {loggedInUser?.lastName}
                    </>
                  ) : (
                    "Log in"
                  )}
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
