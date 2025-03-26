// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import emailjs from "emailjs-com";
// import AfterSuccessPopUp from "@/components/Popup/AfterSuccessPopUp/AfterSuccessPopUp";
// import { selectTheme } from "@/store/features/design/designSlice";
// import { useSelector } from "react-redux";
// import { BsTelephone } from "react-icons/bs";
// import { CiLocationOn } from "react-icons/ci";
// import { VscSend } from "react-icons/vsc";
// import "./contactus.scss"; // Ensure it's using Tailwind or properly scoped

// const ContactUs = () => {
//   const initialForm = {
//     name: "",
//     email: "",
//     mobileNumber: "",
//     category: "fundraising",
//     description: "",
//   };

//   const [contactForm, setContactForm] = useState({ ...initialForm });
//   const [formSubmitted, setFormSubmitted] = useState(false);

//   const onChangeFormHandler = (event) => {
//     const { name, value } = event.target;
//     setContactForm((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   const formSubmitHandler = (event) => {
//     event.preventDefault();

//     emailjs
//       .send(
//         process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
//         process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
//         {
//           name: contactForm.name,
//           email: contactForm.email,
//           mobile: contactForm.mobileNumber,
//           inquiryType: contactForm.category,
//           description: contactForm.description,
//         },
//         process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
//       )
//       .then(() => {
//         setFormSubmitted(true);
//         setContactForm(initialForm);
//       })
//       .catch((error) => {
//         console.error("Error:", error);
//       });
//   };

//   useEffect(() => {
//     document.title = "Contact Us | The Capital Hub";
//   }, []);

//   const theme = useSelector(selectTheme);

//   return (
//     <div className="contact_us_container" data-bs-theme={theme}>
//       {formSubmitted && <AfterSuccessPopUp contactFrom onClose={() => setFormSubmitted(false)} />}

//       <div className="container-fluid contactus_container">
//         <div className="title_section">
//           <h2>Contact Us</h2>
//           <span className="mx-2">Our experts will be happy to assist you with your queries</span>
//         </div>

//         <div className="container mt-5">
//           <form className="d-flex gap-3 flex-column" onSubmit={formSubmitHandler}>
//             <div className="row row-cols-1 row-cols-lg-2">
//               <div className="form-input col">
//                 <label htmlFor="name">Name</label>
//                 <input
//                   id="name"
//                   type="text"
//                   name="name"
//                   value={contactForm.name}
//                   onChange={onChangeFormHandler}
//                   required
//                 />
//               </div>
//               <div className="form-input col">
//                 <label htmlFor="email">Email</label>
//                 <input
//                   id="email"
//                   type="email"
//                   name="email"
//                   value={contactForm.email}
//                   onChange={onChangeFormHandler}
//                   required
//                 />
//               </div>
//             </div>

//             <div className="row row-cols-1 row-cols-lg-2">
//               <div className="form-input col">
//                 <label htmlFor="mobileNumber">Mobile Number</label>
//                 <input
//                   id="mobileNumber"
//                   type="tel"
//                   name="mobileNumber"
//                   value={contactForm.mobileNumber}
//                   onChange={onChangeFormHandler}
//                   required
//                 />
//               </div>
//               <div className="form-input col">
//                 <label htmlFor="category">Choose one</label>
//                 <select
//                   id="category"
//                   name="category"
//                   value={contactForm.category}
//                   onChange={(e) => onChangeFormHandler(e)}
//                   required
//                 >
//                   <option value="fundraising">Fundraising</option>
//                   <option value="webdevelopment">Web Development</option>
//                 </select>
//               </div>
//             </div>

//             <div className="form-input px-2">
//               <label htmlFor="description">Description</label>
//               <textarea
//                 id="description"
//                 name="description"
//                 value={contactForm.description}
//                 onChange={onChangeFormHandler}
//                 rows={5}
//                 required
//               />
//             </div>

//             <button type="submit">Submit</button>
//           </form>

//           <div className="card-container card-container_contact mt-3">
//             <div className="card">
//               <BsTelephone size={75} />
//               <div className="text_content">
//                 <h2>Customer Support</h2>
//                 <span style={{ color: "#FD5901", fontSize: "15px", cursor: "pointer" }}>
//                   +91 6366255319, +91 8217839506
//                 </span>
//                 <p>You may call us Monday to Friday 9:00 am - 5:30 pm.</p>
//               </div>
//               <button>
//                 <Link href="tel:+918217839506">Call Us</Link>
//               </button>
//             </div>

//             <div className="card">
//               <VscSend size={75} />
//               <div className="text_content">
//                 <h2>Email us</h2>
//                 <span style={{ color: "#FD5901", fontSize: "15px", fontWeight: "500" }}>
//                   investments@thecapitalhub.in
//                 </span>
//                 <p>Our customer support team will respond as soon as possible.</p>
//               </div>
//               <button>
//                 <Link href="mailto:investments@thecapitalhub.in">Send Email</Link>
//               </button>
//             </div>

//             <div className="card">
//               <CiLocationOn size={75} />
//               <div className="text_content">
//                 <h2>Our address</h2>
//                 <p>
//                   The Capital Hub <br />
//                   7th block, Jayanagar, <br /> Bengaluru - 560070
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="title_section mb-5">
//           <h2>Follow us on</h2>
//           <div className="followus_image_section">
//             <Link href="https://facebook.com">
//               <Image src="/Images/fb_contact.svg" alt="Facebook" width={40} height={40} />
//             </Link>
//             <Link href="https://instagram.com/capitalhub_official">
//               <Image src="/Images/insta_contact.svg" alt="Instagram" width={40} height={40} />
//             </Link>
//             <Link href="https://twitter.com/TheCapitalHub_">
//               <Image src="/Images/tw_contact.svg" alt="Twitter" width={40} height={40} />
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Twitter, Instagram } from "lucide-react";
import { toast } from "react-hot-toast";

export default function ContactUs() {
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		service: "fundraising",
		message: "",
	});

	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsSubmitting(true);

		try {
			// Replace these with your actual EmailJS service, template, and user IDs
			const templateParams = {
				from_name: `${formData.firstName} ${formData.lastName}`,
				from_email: formData.email,
				phone: formData.phone,
				service: formData.service,
				message: formData.message,
			};

			// You need to set up EmailJS with your service ID, template ID, and user ID
			// await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams, 'YOUR_USER_ID')

			// For demo purposes, we'll just simulate a successful submission
			await new Promise((resolve) => setTimeout(resolve, 1500));

			toast.success("Message sent successfully!");
			setFormData({
				firstName: "",
				lastName: "",
				email: "",
				phone: "",
				service: "fundraising",
				message: "",
			});
		} catch (error) {
			console.error("Error sending message:", error);
			toast.error("Failed to send message. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
				delayChildren: 0.3,
			},
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { type: "spring", stiffness: 100 },
		},
	};

	const contactInfo = [
		{
			icon: <Phone size={20} />,
			text: "+1012 3456 789",
			href: "tel:+10123456789",
		},
		{
			icon: <Mail size={20} />,
			text: "demo@gmail.com",
			href: "mailto:demo@gmail.com",
		},
		{
			icon: <MapPin size={20} />,
			text: "132 Dartmouth Street Boston, Massachusetts 02156 United States",
			href: "https://maps.google.com/?q=132+Dartmouth+Street+Boston+Massachusetts+02156",
		},
	];

	return (
		<div className="min-h-fit flex flex-col bg-[#050505]">
			<main className="flex-grow">
				<motion.div
					className="container mx-auto py-12 px-6 md:px-12"
					initial="hidden"
					animate="visible"
					variants={containerVariants}
				>
					<motion.div className="text-center mb-12" variants={itemVariants}>
						<h1 className="text-4xl font-bold text-white mb-4">Contact Us</h1>
						<p className="text-gray-300">
							Our experts will be happy to assist you with your queries
						</p>
					</motion.div>

					<div className="bg-[#111125] rounded-xl overflow-hidden shadow-xl">
						<div className="grid grid-cols-1 md:grid-cols-3">
							{/* Contact Information */}
							<motion.div
								className="bg-[#0d0d20] p-8 text-white"
								variants={itemVariants}
							>
								<h2 className="text-2xl font-semibold mb-4">
									Contact Information
								</h2>
								<p className="text-gray-400 mb-8">
									Say something to start a live chat!
								</p>

								<div className="space-y-6">
									{contactInfo.map((item, index) => (
										<motion.a
											key={index}
											href={item.href}
											className="flex items-start gap-4 text-gray-300 hover:text-white transition-colors"
											whileHover={{ x: 5 }}
											target={item.icon.type === MapPin ? "_blank" : undefined}
											rel={
												item.icon.type === MapPin
													? "noopener noreferrer"
													: undefined
											}
										>
											<span className="mt-1 text-orange-500">{item.icon}</span>
											<span>{item.text}</span>
										</motion.a>
									))}
								</div>

								<div className="flex gap-4 mt-12">
									<motion.a
										href="https://twitter.com"
										target="_blank"
										rel="noopener noreferrer"
										className="text-white hover:text-orange-500 transition-colors"
										whileHover={{ y: -5 }}
									>
										<Twitter size={20} />
									</motion.a>
									<motion.a
										href="https://instagram.com"
										target="_blank"
										rel="noopener noreferrer"
										className="text-white hover:text-orange-500 transition-colors"
										whileHover={{ y: -5 }}
									>
										<Instagram size={20} />
									</motion.a>
								</div>

								{/* Decorative circle */}
								<div className="relative mt-12">
									<div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-32 rounded-full border border-gray-700 opacity-50"></div>
								</div>
							</motion.div>

							{/* Contact Form */}
							<motion.div className="col-span-2 p-8" variants={itemVariants}>
								<form
									onSubmit={handleSubmit}
									className="grid grid-cols-1 md:grid-cols-2 gap-6"
								>
									<div>
										<label
											htmlFor="firstName"
											className="block text-sm text-gray-400 mb-1"
										>
											First Name
										</label>
										<input
											type="text"
											id="firstName"
											name="firstName"
											value={formData.firstName}
											onChange={handleChange}
											className="w-full bg-[#1a1a35] text-white border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
											required
										/>
									</div>

									<div>
										<label
											htmlFor="lastName"
											className="block text-sm text-gray-400 mb-1"
										>
											Last Name
										</label>
										<input
											type="text"
											id="lastName"
											name="lastName"
											value={formData.lastName}
											onChange={handleChange}
											className="w-full bg-[#1a1a35] text-white border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
											required
										/>
									</div>

									<div>
										<label
											htmlFor="email"
											className="block text-sm text-gray-400 mb-1"
										>
											Email
										</label>
										<input
											type="email"
											id="email"
											name="email"
											value={formData.email}
											onChange={handleChange}
											className="w-full bg-[#1a1a35] text-white border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
											required
										/>
									</div>

									<div>
										<label
											htmlFor="phone"
											className="block text-sm text-gray-400 mb-1"
										>
											Phone Number
										</label>
										<input
											type="tel"
											id="phone"
											name="phone"
											value={formData.phone}
											onChange={handleChange}
											className="w-full bg-[#1a1a35] text-white border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
											required
										/>
									</div>

									<div className="md:col-span-2">
										<label className="block text-sm text-gray-400 mb-3">
											Choose One
										</label>
										<div className="flex gap-8">
											<label className="flex items-center gap-2 cursor-pointer">
												<input
													type="radio"
													name="service"
													value="fundraising"
													checked={formData.service === "fundraising"}
													onChange={handleChange}
													className="text-orange-500 focus:ring-orange-500"
												/>
												<span className="text-white">Fundraising</span>
											</label>
											<label className="flex items-center gap-2 cursor-pointer">
												<input
													type="radio"
													name="service"
													value="webDevelopment"
													checked={formData.service === "webDevelopment"}
													onChange={handleChange}
													className="text-orange-500 focus:ring-orange-500"
												/>
												<span className="text-white">Web Development</span>
											</label>
										</div>
									</div>

									<div className="md:col-span-2">
										<label
											htmlFor="message"
											className="block text-sm text-gray-400 mb-1"
										>
											Message
										</label>
										<textarea
											id="message"
											name="message"
											value={formData.message}
											onChange={handleChange}
											placeholder="Write your message..."
											rows={4}
											className="w-full bg-[#1a1a35] text-white border border-gray-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
											required
										></textarea>
									</div>

									<div className="md:col-span-2 flex justify-end">
										<motion.button
											type="submit"
											className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md flex items-center gap-2 disabled:opacity-70"
											whileHover={{ scale: 1.05 }}
											whileTap={{ scale: 0.95 }}
											disabled={isSubmitting}
										>
											{isSubmitting ? "Sending..." : "Send Message"}
											<Send size={18} />
										</motion.button>
									</div>
								</form>

								{/* Decorative paper plane */}
								<motion.div
									className="hidden md:block absolute bottom-12 right-12"
									animate={{
										y: [0, -15, 0],
										rotate: [0, 5, 0],
									}}
									transition={{
										repeat: Number.POSITIVE_INFINITY,
										duration: 3,
										ease: "easeInOut",
									}}
								>
									<svg
										width="80"
										height="80"
										viewBox="0 0 80 80"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M70 10L36 44"
											stroke="#FF5722"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
										<path
											d="M70 10L48 70L36 44L10 32L70 10Z"
											stroke="#FF5722"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
								</motion.div>
							</motion.div>
						</div>
					</div>
				</motion.div>
			</main>
		</div>
	);
}
