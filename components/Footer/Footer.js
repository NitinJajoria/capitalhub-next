import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { selectIsInvestor } from "@/store/features/user/userSlice";
import { selectTheme, toggleTheme } from "@/store/features/design/designSlice";

// Import images directly
import FbIcon from "@/public/Images/Fb.svg";
import TwIcon from "@/public/Images/Tw.svg";
import InIcon from "@/public/Images/In.svg";
import YtIcon from "@/public/Images/Yt.svg";
import "./Footer.scss";

const Footer = ({ className }) => {
	const isInvestor = useSelector(selectIsInvestor);
	const theme = useSelector(selectTheme);
	const [selectedMode, setSelectedMode] = useState(theme);
	const dispatch = useDispatch();

	const handleModeChange = (event) => {
		setSelectedMode(event.target.value);
		dispatch(toggleTheme(event.target.value));
	};

	return (
		<div>
			<div className={`container-fluid footer_container ${className}`}>
				<div className="container">
					<div className="row justify-content-center">
						<div className="d-flex flex-column justify-content-center align-items-center py-2">
							<p className="m-1">
								Choose how your Capital hub experience looks for this device.
							</p>
						</div>

						{/* Social Media Links */}
						<div className="col-md-6 col-sm-6 text-center footer_list_item">
							<h4>Get in touch</h4>
							<p>Follow us on social media and stay updated with our services</p>
							<div className="d-flex justify-content-center gap-3">
								<a href="https://www.facebook.com/p/Capital-HUB-100086708877527/">
									<Image src={FbIcon} alt="Facebook" width={24} height={24} />
								</a>
								<a href="https://twitter.com/TheCapitalHub_">
									<Image src={TwIcon} alt="Twitter" width={24} height={24} />
								</a>
								<a href="https://instagram.com/capitalhub_official?igshid=MzRlODBiNWFlZA==">
									<Image src={InIcon} alt="Instagram" width={24} height={24} />
								</a>
							</div>
						</div>

						{/* Made with Love */}
						<div className="text-center my-3 mx-2">
							<a href="https://madewithloveinindia.org" target="_blank">
								Made with{" "}
								<span aria-label="Love" style={{ color: "#f43f5e" }}>
									&#x1F9E1;
								</span>{" "}
								in India
							</a>
							by <Link href="/">Capital Hub</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Terms & Policies */}
			<div
				className="d-flex justify-content-center align-items-center py-2"
				style={{ backgroundColor: "#fff" }}
			>
				<Link href="/terms-and-conditions" style={{ color: "#000", fontWeight: "bold" }}>
					Terms & Conditions
				</Link>
				<p style={{ padding: "0 5px", marginBottom: "0", fontWeight: "bold" }}>|</p>
				<Link href="/refund-policy" style={{ color: "#000", fontWeight: "bold" }}>
					Refund & Policy
				</Link>
				<p style={{ padding: "0 5px", marginBottom: "0", fontWeight: "bold" }}>|</p>
				<Link href="/privacy" style={{ color: "#000", fontWeight: "bold" }}>
					Privacy Policy
				</Link>
			</div>
		</div>
	);
};

export default Footer;
