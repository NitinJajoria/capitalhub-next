// import React, { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { useDispatch, useSelector } from "react-redux";
// import { selectIsInvestor } from "@/store/features/user/userSlice";
// import { selectTheme, toggleTheme } from "@/store/features/design/designSlice";

// // Import images directly
// import FbIcon from "@/public/Images/Fb.svg";
// import TwIcon from "@/public/Images/Tw.svg";
// import InIcon from "@/public/Images/In.svg";
// import YtIcon from "@/public/Images/Yt.svg";
// import "./Footer.scss";

// const Footer = ({ className }) => {
// 	const isInvestor = useSelector(selectIsInvestor);
// 	const theme = useSelector(selectTheme);
// 	const [selectedMode, setSelectedMode] = useState(theme);
// 	const dispatch = useDispatch();

// 	const handleModeChange = (event) => {
// 		setSelectedMode(event.target.value);
// 		dispatch(toggleTheme(event.target.value));
// 	};

// 	return (
// 		<div>
// 			<div className={`container-fluid footer_container ${className}`}>
// 				<div className="container">
// 					<div className="row justify-content-center">
// 						<div className="d-flex flex-column justify-content-center align-items-center py-2">
// 							<p className="m-1">
// 								Choose how your Capital hub experience looks for this device.
// 							</p>
// 						</div>

// 						{/* Social Media Links */}
// 						<div className="col-md-6 col-sm-6 text-center footer_list_item">
// 							<h4>Get in touch</h4>
// 							<p>Follow us on social media and stay updated with our services</p>
// 							<div className="d-flex justify-content-center gap-3">
// 								<a href="https://www.facebook.com/p/Capital-HUB-100086708877527/">
// 									<Image src={FbIcon} alt="Facebook" width={24} height={24} />
// 								</a>
// 								<a href="https://twitter.com/TheCapitalHub_">
// 									<Image src={TwIcon} alt="Twitter" width={24} height={24} />
// 								</a>
// 								<a href="https://instagram.com/capitalhub_official?igshid=MzRlODBiNWFlZA==">
// 									<Image src={InIcon} alt="Instagram" width={24} height={24} />
// 								</a>
// 							</div>
// 						</div>

// 						{/* Made with Love */}
// 						<div className="text-center my-3 mx-2">
// 							<a href="https://madewithloveinindia.org" target="_blank">
// 								Made with{" "}
// 								<span aria-label="Love" style={{ color: "#f43f5e" }}>
// 									&#x1F9E1;
// 								</span>{" "}
// 								in India
// 							</a>
// 							by <Link href="/">Capital Hub</Link>
// 						</div>
// 					</div>
// 				</div>
// 			</div>

// 			{/* Terms & Policies */}
// 			<div
// 				className="d-flex justify-content-center align-items-center py-2"
// 				style={{ backgroundColor: "#fff" }}
// 			>
// 				<Link href="/terms-and-conditions" style={{ color: "#000", fontWeight: "bold" }}>
// 					Terms & Conditions
// 				</Link>
// 				<p style={{ padding: "0 5px", marginBottom: "0", fontWeight: "bold" }}>|</p>
// 				<Link href="/refund-policy" style={{ color: "#000", fontWeight: "bold" }}>
// 					Refund & Policy
// 				</Link>
// 				<p style={{ padding: "0 5px", marginBottom: "0", fontWeight: "bold" }}>|</p>
// 				<Link href="/privacy" style={{ color: "#000", fontWeight: "bold" }}>
// 					Privacy Policy
// 				</Link>
// 			</div>
// 		</div>
// 	);
// };

// export default Footer;

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Twitter, Instagram, Linkedin, Facebook, Send } from "lucide-react";
import { useState } from "react";

export default function Footer() {
	const [email, setEmail] = useState("");

	const handleSubscribe = (e) => {
		e.preventDefault();
		// Implement subscription logic here
		alert(`Thank you for subscribing with: ${email}`);
		setEmail("");
	};

	const footerAnimation = {
		hidden: { opacity: 0, y: 50 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				staggerChildren: 0.1,
				delayChildren: 0.3,
			},
		},
	};

	const itemAnimation = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0 },
	};

	return (
		<motion.footer
			className="bg-[#050505] text-white py-12 px-6 md:px-12"
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true }}
			variants={footerAnimation}
		>
			<div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
				{/* General */}
				<motion.div variants={itemAnimation}>
					<h3 className="text-xl font-semibold mb-4">General</h3>
					<ul className="space-y-2">
						<li>
							<Link
								href="/about"
								className="hover:text-orange-500 transition-colors"
							>
								About Us
							</Link>
						</li>
						<li>
							<Link
								href="/pricing"
								className="hover:text-orange-500 transition-colors"
							>
								Pricing
							</Link>
						</li>
						<li>
							<Link
								href="/contact"
								className="hover:text-orange-500 transition-colors"
							>
								Contact Us
							</Link>
						</li>
					</ul>
					<p className="mt-4 text-gray-400 text-sm">
						Lorem ipsum dolor sit amet consectetur. Magna integer enim vitae
						vulputate eu vitae tristique.
					</p>
				</motion.div>

				{/* Policies */}
				<motion.div variants={itemAnimation}>
					<h3 className="text-xl font-semibold mb-4">Policies</h3>
					<ul className="space-y-2">
						<li>
							<Link
								href="/security"
								className="hover:text-orange-500 transition-colors"
							>
								Security safeguards
							</Link>
						</li>
						<li>
							<Link
								href="/terms"
								className="hover:text-orange-500 transition-colors"
							>
								Terms of service
							</Link>
						</li>
						<li>
							<Link
								href="/privacy"
								className="hover:text-orange-500 transition-colors"
							>
								Privacy
							</Link>
						</li>
						<li>
							<Link
								href="/accessibility"
								className="hover:text-orange-500 transition-colors"
							>
								Accessibility
							</Link>
						</li>
					</ul>
				</motion.div>

				{/* Get in touch */}
				<motion.div variants={itemAnimation}>
					<h3 className="text-xl font-semibold mb-4">Get in touch</h3>
					<p className="text-gray-400 mb-4">
						Follow us on social media and stay updated with the latest
						information about our services
					</p>
					<div className="flex gap-4 mt-4">
						<motion.a
							href="https://facebook.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#4267B2" }}
							className="bg-gray-800 p-2 rounded-full"
						>
							<Facebook size={20} />
						</motion.a>
						<motion.a
							href="https://twitter.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#1DA1F2" }}
							className="bg-gray-800 p-2 rounded-full"
						>
							<Twitter size={20} />
						</motion.a>
						<motion.a
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#E1306C" }}
							className="bg-gray-800 p-2 rounded-full"
						>
							<Instagram size={20} />
						</motion.a>
						<motion.a
							href="https://linkedin.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#0077B5" }}
							className="bg-gray-800 p-2 rounded-full"
						>
							<Linkedin size={20} />
						</motion.a>
					</div>
				</motion.div>

				{/* Subscribe */}
				<motion.div variants={itemAnimation}>
					<h3 className="text-xl font-semibold mb-4">Subscribe to our Lorem</h3>
					<p className="text-gray-400 mb-4">
						Lorem ipsum dolor sit amet consectetur. Viverra enim est amet est
						massa eget. Sed varius convallis netus aliquet duis ut.
					</p>
					<form onSubmit={handleSubscribe} className="flex mt-4">
						<input
							type="email"
							placeholder="Enter your mail"
							className="bg-gray-800 text-white px-4 py-2 rounded-l-md flex-grow focus:outline-none"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
						<motion.button
							type="submit"
							className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-r-md"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							<Send size={18} />
						</motion.button>
					</form>
				</motion.div>
			</div>

			<motion.div
				className="container mx-auto mt-12 pt-6 border-t border-gray-800 text-center text-gray-400 text-sm"
				variants={itemAnimation}
			>
				<p>© {new Date().getFullYear()} CAPITAL HUB. All rights reserved.</p>
			</motion.div>
		</motion.footer>
	);
}
