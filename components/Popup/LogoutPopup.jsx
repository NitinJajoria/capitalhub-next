"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearUser } from "@/redux/slices/authSlice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useCurrentSection } from "@/hooks/useCurrentSection";

const LogoutPopup = ({ isOpen, onClose }) => {
	const { currentSection, highlightColor } = useCurrentSection();
	const dispatch = useDispatch();
	const router = useRouter();

	const handleLogout = async () => {
		try {
			// Clear Redux state
			dispatch(clearUser());

			// Clear localStorage
			localStorage.removeItem("accessToken");
			localStorage.removeItem("isLoggedIn");
			localStorage.removeItem("userVisit");
			// localStorage.removeItem("InvestorAccounts");
			// localStorage.removeItem("StartupAccounts");

			// Show success message
			toast.success("Logged out successfully!");

			// Close popup
			onClose();

			// Redirect to login page
			router.push("/login");
		} catch (error) {
			console.error("Logout error:", error);

			dispatch(clearUser());
			localStorage.removeItem("accessToken");
			localStorage.removeItem("isLoggedIn");
			localStorage.removeItem("userVisit");
			// localStorage.removeItem("InvestorAccounts");
			// localStorage.removeItem("StartupAccounts");

			toast.success("Logged out successfully!");
			onClose();
			router.push("/login");
		}
	};

	const overlayVariants = {
		hidden: { opacity: 0 },
		visible: { opacity: 1 },
		exit: { opacity: 0 },
	};

	const modalVariants = {
		hidden: {
			opacity: 0,
			scale: 0.8,
			y: -50,
		},
		visible: {
			opacity: 1,
			scale: 1,
			y: 0,
			transition: {
				type: "spring",
				stiffness: 300,
				damping: 25,
			},
		},
		exit: {
			opacity: 0,
			scale: 0.8,
			y: -50,
			transition: {
				duration: 0.2,
			},
		},
	};

	const iconVariants = {
		hidden: { scale: 0, rotate: -180 },
		visible: {
			scale: 1,
			rotate: 0,
			transition: {
				delay: 0.2,
				type: "spring",
				stiffness: 200,
			},
		},
	};

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className="fixed inset-0 z-50 flex items-center justify-center p-4"
					initial="hidden"
					animate="visible"
					exit="exit"
					variants={overlayVariants}
				>
					{/* Backdrop */}
					<motion.div
						className="absolute inset-0 bg-black/60 backdrop-blur-sm"
						onClick={onClose}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					/>

					{/* Modal */}
					<motion.div
						className="relative bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-8 mx-4"
						variants={modalVariants}
						onClick={(e) => e.stopPropagation()}
					>
						{/* Logout Icon */}
						<motion.div
							className="flex items-center justify-center mb-6"
							variants={iconVariants}
						>
							<div className={`w-16 h-16 bg-${highlightColor}-500 rounded-2xl flex items-center justify-center`}>
								<LogOut className="w-8 h-8 text-white" />
							</div>
						</motion.div>

						{/* Title */}
						<motion.div
							className="text-center mb-8"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3 }}
						>
							<h2 className="text-white text-xl font-medium">
								Are you sure you want to{" "}
								<span className={`text-${highlightColor}-500 font-semibold`}>Log Out?</span>
							</h2>
						</motion.div>

						{/* Buttons */}
						<motion.div
							className="flex gap-4"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4 }}
						>
							{/* Cancel Button */}
							<Button
								onClick={onClose}
								className="flex-1 bg-gray-600 hover:bg-gray-700 text-white h-12 rounded-full font-medium transition-all duration-200 hover:scale-105 cursor-pointer"
							>
								Cancel
							</Button>

							{/* Logout Button */}
							<Button
								onClick={handleLogout}
								className={`flex-1 bg-${highlightColor}-500 hover:bg-${highlightColor}-600 text-white h-12 rounded-full font-medium transition-all duration-200 hover:scale-105 disabled:opacity-50 cursor-pointer`}
							>
								Log out
							</Button>
						</motion.div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default LogoutPopup;
