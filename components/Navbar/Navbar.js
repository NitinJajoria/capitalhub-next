// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import Image from "next/image";
// import { RxCross2 } from "react-icons/rx";
// import { useSelector } from "react-redux";
// import { setThemeColor } from "../../utils/setThemeColor";
// import Logo from "@/Public/Images/Logo.svg";
// import HambergerIcon from "@/Public/Images/Hamberger.svg";
// import "./navbar.scss";

// const Navbar = () => {
//   const [clicked, setClicked] = useState(false);
//   const [selectedLink, setSelectedLink] = useState("home");
//   const [isScrolling, setIsScrolling] = useState(false);
//   const [isLoggedInLocal, setIsLoggedInLocal] = useState(null);

//   const loggedInUser = useSelector((state) => state.user.loggedInUser);
//   const router = useRouter();

//   useEffect(() => {
//     setThemeColor();
//     setIsLoggedInLocal(localStorage.getItem("isLoggedIn"));

//     const handleScroll = () => {
//       setIsScrolling(window.pageYOffset > 0);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleClick = () => setClicked(!clicked);

//   const isLoggedIn = () => {
//     if (!isLoggedInLocal || !loggedInUser) return router.push("/login");
//     if (isLoggedInLocal === "true") return router.push("/investor/home");
//     return router.push("/home");
//   };

//   return (
//     <div className="nav_bar_container">
//       <div className="container nav_container">
//         <nav className={`nav ${isScrolling ? "scrolling-nav" : ""}`}>
//           <div className="hamberger_logo_login_container">
//             <div className="logo_hamberger">
//               <div id="mobile" onClick={handleClick}>
//                 {clicked ? (
//                   <RxCross2 size={"2rem"} className="i" />
//                 ) : (
//                   <Image src={HambergerIcon} alt="hamburger" />
//                 )}
//               </div>
//               <Link href="/" className="logo">
//                 <Image src={Logo} alt="bar" />
//               </Link>
//             </div>
//             <div>
//               <li>
//                 <button
//                   className="mobile_loginbtn"
//                   onClick={() => {
//                     setSelectedLink("login");
//                     isLoggedIn();
//                   }}
//                 >
//                   {loggedInUser && isLoggedInLocal ? (
//                     <>{loggedInUser?.firstName}</>
//                   ) : (
//                     "Log in"
//                   )}
//                 </button>
//               </li>
//             </div>
//           </div>

//           <div className={`navbar-items ${clicked ? "active" : ""}`}>
//             <ul id="navbar" className={clicked ? "active" : ""}>
//               <li>
//                 <Link
//                   href="/about"
//                   className={selectedLink === "about" ? "active" : ""}
//                   onClick={() => setSelectedLink("about")}
//                 >
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="/contactus"
//                   className={selectedLink === "contactus" ? "active" : ""}
//                   onClick={() => setSelectedLink("contactus")}
//                 >
//                   Contact Us
//                 </Link>
//               </li>

//               <li>
//                 <Link
//                   href="/our-investor"
//                   className={selectedLink === "investor" ? "active" : ""}
//                   onClick={() => setSelectedLink("investor")}
//                 >
//                   Investor
//                 </Link>
//               </li>
//               <li>
//                 <Link
//                   href="/startup"
//                   className={selectedLink === "startup" ? "active" : ""}
//                   onClick={() => setSelectedLink("startup")}
//                 >
//                   StartUp
//                 </Link>
//               </li>

//               <li>
//                 <button
//                   className="loginbtn"
//                   onClick={() => {
//                     setSelectedLink("login");
//                     isLoggedIn();
//                   }}
//                   style={{ fontSize: "14px" }}
//                 >
//                   {loggedInUser && isLoggedInLocal ? (
//                     <>
//                       {loggedInUser?.firstName} {loggedInUser?.lastName}
//                     </>
//                   ) : (
//                     "Log in"
//                   )}
//                 </button>
//               </li>
//             </ul>
//           </div>
//         </nav>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Logo from "@/Public/Images/thecapitalhub-logo.png";
import "../Navbar/Navbar.scss";

const navItems = [
	{ name: "Home", href: "/" },
	{ name: "Investor", href: "/investor" },
	{ name: "Startup", href: "/startup" },
	{ name: "Services", href: "/services" },
	{ name: "About Us", href: "/about" },
	{ name: "Contact Us", href: "/contactus" },
];

export default function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	return (
		<motion.header
			className="bg-[#050505] text-white py-3 px-6 md:px-12"
			initial={{ y: -100 }}
			animate={{ y: 0 }}
			transition={{ type: "spring", stiffness: 100 }}
		>
			<div className="container mx-auto flex justify-between items-center">
				<Link href="/" className="flex items-center gap-2">
					<motion.div
						whileHover={{ rotate: 10 }}
						transition={{ type: "spring", stiffness: 300 }}
					>
						{/* <svg
							width="30"
							height="30"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#FF5722" />
							<path
								d="M2 17L12 22L22 17M2 12L12 17L22 12"
								stroke="#FF5722"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg> */}
						<Image src={Logo} alt="bar" className="w-12" />
					</motion.div>
					<span className="font-bold text-xl">CAPITAL HUB</span>
				</Link>

				{/* Desktop Navigation */}
				<nav className="hidden md:flex items-center gap-6 glass-effect">
					{navItems.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className={`hover:text-orange-500 transition-colors ${
								item.name === "Home" ? "text-orange-500" : ""
							}`}
						>
							{item.name}
						</Link>
					))}
				</nav>

				<motion.div
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
					className=""
				>
					<Link
						href="/login"
						className="hidden md:block text-white px-6 py-2 rounded-full transition-colors"
            id="loginbtn"
					>
						Login
					</Link>
				</motion.div>



				{/* Mobile menu button */}
				<button
					className="md:hidden text-white"
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
				>
					{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
				</button>
			</div>

			{/* Mobile Navigation */}
			{mobileMenuOpen && (
				<motion.div
					className="md:hidden absolute top-16 left-0 right-0 bg-[#0a0a1a] z-50 border-t border-gray-800"
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -20 }}
					transition={{ duration: 0.2 }}
				>
					<div className="container mx-auto py-4 px-6 flex flex-col gap-4">
						{navItems.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className={`hover:text-orange-500 transition-colors ${
									item.name === "Contact Us" ? "text-orange-500" : ""
								}`}
								onClick={() => setMobileMenuOpen(false)}
							>
								{item.name}
							</Link>
						))}
						<Link
							href="/login"
							className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full transition-colors text-center mt-2"
							onClick={() => setMobileMenuOpen(false)}
						>
							Login
						</Link>
					</div>
				</motion.div>
			)}
		</motion.header>
	);
}
