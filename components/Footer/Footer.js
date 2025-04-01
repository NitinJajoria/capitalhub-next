"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Twitter, Instagram, Linkedin, Facebook, Send } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
			className="bg-background text-foreground py-12 px-6 md:px-12 border-t border-border"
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
					<p className="mt-4 text-muted-foreground text-sm">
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
					<p className="text-muted-foreground mb-4">
						Follow us on social media and stay updated with the latest
						information about our services
					</p>
					<div className="flex gap-4 mt-4">
						<motion.a
							href="https://facebook.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#4267B2" }}
							className="bg-secondary p-2 rounded-full"
						>
							<Facebook size={20} />
						</motion.a>
						<motion.a
							href="https://twitter.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#1DA1F2" }}
							className="bg-secondary p-2 rounded-full"
						>
							<Twitter size={20} />
						</motion.a>
						<motion.a
							href="https://instagram.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#E1306C" }}
							className="bg-secondary p-2 rounded-full"
						>
							<Instagram size={20} />
						</motion.a>
						<motion.a
							href="https://linkedin.com"
							target="_blank"
							rel="noopener noreferrer"
							whileHover={{ y: -5, color: "#0077B5" }}
							className="bg-secondary p-2 rounded-full"
						>
							<Linkedin size={20} />
						</motion.a>
					</div>
				</motion.div>

				{/* Subscribe */}
				<motion.div variants={itemAnimation}>
					<h3 className="text-xl font-semibold mb-4">Subscribe to our Lorem</h3>
					<p className="text-muted-foreground mb-4">
						Lorem ipsum dolor sit amet consectetur. Viverra enim est amet est
						massa eget. Sed varius convallis netus aliquet duis ut.
					</p>
					<form onSubmit={handleSubscribe} className="flex mt-4">
						<Input
							type="email"
							placeholder="Enter your email"
							className="rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
						<Button
							type="submit"
							className="bg-orange-500 hover:bg-orange-600 text-white rounded-l-none"
							variant="default"
						>
							<Send size={18} />
						</Button>
					</form>
				</motion.div>
			</div>

			<motion.div
				className="container mx-auto mt-12 pt-6 border-t border-border flex justify-center items-center text-muted-foreground text-sm"
				variants={itemAnimation}
			>
				<p>© {new Date().getFullYear()} CAPITAL HUB. All rights reserved.</p>
			</motion.div>
		</motion.footer>
	);
}
