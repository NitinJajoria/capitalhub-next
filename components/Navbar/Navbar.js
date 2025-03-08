"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from "react-redux";
import { setThemeColor } from "../../utils/setThemeColor";
import Logo from "@/Public/Images/Logo.svg";
import HambergerIcon from "@/Public/Images/Hamberger.svg";
import "./navbar.scss";

const Navbar = () => {
  const [clicked, setClicked] = useState(false);
  const [selectedLink, setSelectedLink] = useState("home");
  const [isScrolling, setIsScrolling] = useState(false);
  const [isLoggedInLocal, setIsLoggedInLocal] = useState(null);

  const loggedInUser = useSelector((state) => state.user.loggedInUser);
  const router = useRouter();

  useEffect(() => {
    setThemeColor();
    setIsLoggedInLocal(localStorage.getItem("isLoggedIn"));

    const handleScroll = () => {
      setIsScrolling(window.pageYOffset > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => setClicked(!clicked);

  const isLoggedIn = () => {
    if (!isLoggedInLocal || !loggedInUser) return router.push("/login");
    if (isLoggedInLocal === "true") return router.push("/investor/home");
    return router.push("/home");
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
                  <Image src={HambergerIcon} alt="hamburger" />
                )}
              </div>
              <Link href="/" className="logo">
                <Image src={Logo} alt="bar" />
              </Link>
            </div>
            <div>
              <li>
                <button
                  className="mobile_loginbtn"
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
                  href="/startup"
                  className={selectedLink === "startup" ? "active" : ""}
                  onClick={() => setSelectedLink("startup")}
                >
                  StartUp
                </Link>
              </li>
              
              <li>
                <button
                  className="loginbtn"
                  onClick={() => {
                    setSelectedLink("login");
                    isLoggedIn();
                  }}
                  style={{ fontSize: "14px" }}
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
};

export default Navbar;
