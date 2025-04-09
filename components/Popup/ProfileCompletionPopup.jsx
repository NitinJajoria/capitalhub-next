"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function ProfileCompletionPopup({
	isOpen = false,
	onClose,
	onSubmit,
	initialData = {},
}) {
	const [formData, setFormData] = useState({
		firstName: initialData.firstName || "",
		lastName: initialData.lastName || "",
		email: initialData.email || "",
		username: initialData.username || "",
		password: initialData.password || "",
	});

	const [errors, setErrors] = useState({});

	useEffect(() => {
		// If popup is opened, prevent scrolling on the body
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}

		return () => {
			document.body.style.overflow = "auto";
		};
	}, [isOpen]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));

		// Clear error for this field when user types
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: "" }));
		}
	};

	const validateForm = () => {
		const newErrors = {};

		if (!formData.firstName.trim()) {
			newErrors.firstName = "First name is required";
		}

		if (!formData.lastName.trim()) {
			newErrors.lastName = "Last name is required";
		}

		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = "Email is invalid";
		}

		if (!formData.username.trim()) {
			newErrors.username = "Username is required";
		}

		if (!formData.password.trim()) {
			newErrors.password = "Password is required";
		} else if (formData.password.length < 8) {
			newErrors.password = "Password must be at least 8 characters";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		if (validateForm()) {
			onSubmit(formData);
		}
	};

	// Animation variants
	const overlayVariants = {
		hidden: { opacity: 0 },
		visible: { opacity: 1 },
	};

	const modalVariants = {
		hidden: { opacity: 0, y: 50, scale: 0.95 },
		visible: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: { type: "spring", damping: 25 },
		},
		exit: {
			opacity: 0,
			y: 50,
			scale: 0.95,
			transition: { duration: 0.2 },
		},
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
					variants={overlayVariants}
					initial="hidden"
					animate="visible"
					exit="hidden"
				>
					<motion.div
						className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-[#121212] rounded-lg shadow-xl"
						variants={modalVariants}
						initial="hidden"
						animate="visible"
						exit="exit"
					>
						{onClose && (
							<button
								onClick={onClose}
								className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
							>
								<X size={20} />
							</button>
						)}

						<div className="p-6">
							<h2 className="text-2xl font-bold text-white text-center mb-2">
								Complete Your Profile
							</h2>
							<p className="text-gray-400 text-center mb-6">
								Please provide the following information to complete your
								profile
							</p>

							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="space-y-2">
									<label htmlFor="firstName" className="text-sm text-gray-300">
										First Name*
									</label>
									<Input
										id="firstName"
										name="firstName"
										value={formData.firstName}
										onChange={handleChange}
										placeholder="Enter your first name"
										className="bg-[#1e1e1e] border-[#333333] text-white"
									/>
									{errors.firstName && (
										<p className="text-red-500 text-xs mt-1">
											{errors.firstName}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<label htmlFor="lastName" className="text-sm text-gray-300">
										Last Name*
									</label>
									<Input
										id="lastName"
										name="lastName"
										value={formData.lastName}
										onChange={handleChange}
										placeholder="Enter your last name"
										className="bg-[#1e1e1e] border-[#333333] text-white"
									/>
									{errors.lastName && (
										<p className="text-red-500 text-xs mt-1">
											{errors.lastName}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<label htmlFor="email" className="text-sm text-gray-300">
										Email*
									</label>
									<Input
										id="email"
										name="email"
										type="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="Enter your email"
										className="bg-[#1e1e1e] border-[#333333] text-white"
									/>
									{errors.email && (
										<p className="text-red-500 text-xs mt-1">{errors.email}</p>
									)}
								</div>

								<div className="space-y-2">
									<label htmlFor="username" className="text-sm text-gray-300">
										Username*
									</label>
									<Input
										id="username"
										name="username"
										value={formData.username}
										onChange={handleChange}
										placeholder="Enter your username"
										className="bg-[#1e1e1e] border-[#333333] text-white"
									/>
									{errors.username && (
										<p className="text-red-500 text-xs mt-1">
											{errors.username}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<label htmlFor="password" className="text-sm text-gray-300">
										Password*
									</label>
									<Input
										id="password"
										name="password"
										type="password"
										value={formData.password}
										onChange={handleChange}
										placeholder="Create a password"
										className="bg-[#1e1e1e] border-[#333333] text-white"
									/>
									{errors.password && (
										<p className="text-red-500 text-xs mt-1">
											{errors.password}
										</p>
									)}
								</div>

								<motion.div
									className="pt-4"
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
								>
									<Button
										type="submit"
										className="w-full bg-[#FD5901] hover:bg-[#e04e00] text-white"
									>
										Update Profile
									</Button>
								</motion.div>
							</form>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
