import React, { useState, useEffect } from "react";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Users, DollarSign, X, Calendar } from "lucide-react";

const TractionUpdate = ({ startupId, setShowUpdateBanner, onUpdate }) => {
	const [showUpdatePopup, setShowUpdatePopup] = useState(false);
	const [tractionData, setTractionData] = useState(null);
	const [loading, setLoading] = useState(false);
	const [newUpdate, setNewUpdate] = useState({
		revenue: "",
		users: "",
		date: new Date(new Date().setMonth(new Date().getMonth() - 1))
			.toISOString()
			.slice(0, 7), // Previous month in YYYY-MM format
	});

	// Simulate API calls with dummy data
	const dummyTractionData = {
		allUsers: 50,
		update: [
			{
				date: "2025-04",
				revenue: 49995,
				users: 50,
				_id: "6839457b872877e6dca32ed5",
			},
		],
	};

	// Check if update is needed (simulated)
	useEffect(() => {
		const checkTractionUpdate = async () => {
			try {
				// Simulate API call
				const needsUpdate = Math.random() > 0.5; // Random for demo
				if (needsUpdate) {
					setShowUpdatePopup(true);
				}
			} catch (error) {
				console.error("Error checking traction update:", error);
			}
		};

		if (startupId) {
			checkTractionUpdate();
		}
	}, [startupId]);

	// Fetch traction data (simulated)
	useEffect(() => {
		const fetchTractionData = async () => {
			try {
				setLoading(true);
				// Simulate API delay
				await new Promise((resolve) => setTimeout(resolve, 1000));
				setTractionData(dummyTractionData);
			} catch (error) {
				console.error("Error fetching traction data:", error);
			} finally {
				setLoading(false);
			}
		};

		if (startupId) {
			fetchTractionData();
		}
	}, [startupId]);

	const handleSubmit = async () => {
		setLoading(true);

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 1500));

			// Create updated data
			const updatedData = {
				...dummyTractionData,
				allUsers: dummyTractionData.allUsers + Number(newUpdate.users),
				update: [
					...dummyTractionData.update,
					{
						date: newUpdate.date,
						revenue: Number(newUpdate.revenue),
						users: Number(newUpdate.users),
						_id: Date.now().toString(),
					},
				],
			};

			setTractionData(updatedData);
			setShowUpdatePopup(false);

			// Show update banner with traction data
			if (setShowUpdateBanner) {
				setShowUpdateBanner((prev) => ({
					show: true,
					readinessData: prev?.readinessData,
					tractionData: updatedData,
				}));
			}

			// Call onUpdate callback if provided
			if (onUpdate) {
				onUpdate(updatedData);
			}

			// Reset form
			setNewUpdate({
				revenue: "",
				users: "",
				date: new Date(new Date().setMonth(new Date().getMonth() - 1))
					.toISOString()
					.slice(0, 7),
			});
		} catch (error) {
			console.error("Error updating traction:", error);
		} finally {
			setLoading(false);
		}
	};

	const formatChartData = () => {
		if (!tractionData?.update) return [];

		return tractionData.update.map((item) => ({
			date: new Date(`${item.date}-01`).toLocaleDateString("default", {
				month: "short",
				year: "numeric",
			}),
			revenue: item.revenue,
			users: item.users,
		}));
	};

	const formatCurrency = (value) => {
		return new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: "USD",
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		}).format(value);
	};

	const formatNumber = (value) => {
		return new Intl.NumberFormat("en-US").format(value);
	};

	if (loading && !tractionData) {
		return (
			<motion.div
				className="flex items-center justify-center p-8"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
			>
				<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
				<span className="ml-3 text-gray-600 dark:text-gray-400">
					Loading traction data...
				</span>
			</motion.div>
		);
	}

	return (
		<motion.div
			className=""
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			{/* Update Popup Modal */}
			<AnimatePresence>
				{showUpdatePopup && (
					<motion.div
						className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					>
						<motion.div
							className="bg-[var(--background-primary)] rounded-lg shadow-xl max-w-lg w-full p-6"
							initial={{ scale: 0.9, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							exit={{ scale: 0.9, opacity: 0 }}
							transition={{ duration: 0.2 }}
						>
							<div className="flex justify-between items-center mb-6">
								<h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
									<Calendar className="w-5 h-5" />
									Update Traction Data for {newUpdate.date}
								</h3>
								<button
									onClick={() => setShowUpdatePopup(false)}
									className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
								>
									<X className="w-5 h-5" />
								</button>
							</div>

							<div className="space-y-4">
								<div>
									<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
										Revenue
									</label>
									<div className="relative">
										<DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
										<input
											type="number"
											min="0"
											value={newUpdate.revenue}
											onChange={(e) =>
												setNewUpdate({ ...newUpdate, revenue: e.target.value })
											}
											className="w-full pl-10 pr-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-[var(--background-secondary)] text-gray-900 dark:text-gray-100"
											placeholder="Enter revenue amount"
											required
										/>
									</div>
								</div>

								<div>
									<label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
										New Users
									</label>
									<div className="relative">
										<Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
										<input
											type="number"
											min="0"
											value={newUpdate.users}
											onChange={(e) =>
												setNewUpdate({ ...newUpdate, users: e.target.value })
											}
											className="w-full pl-10 pr-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-[var(--background-secondary)] text-gray-900 dark:text-gray-100"
											placeholder="Enter number of new users"
											required
										/>
									</div>
								</div>

								<div className="flex gap-3 pt-4">
									<motion.button
										onClick={handleSubmit}
										disabled={loading}
										className="flex-1 bg-orange-600 hover:bg-orange-700 disabled:bg-blue-400 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
									>
										{loading ? (
											<>
												<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
												Updating...
											</>
										) : (
											"Submit Update"
										)}
									</motion.button>
									<motion.button
										onClick={() => setShowUpdatePopup(false)}
										className="px-6 py-2 border border-white/20 text-gray-700 dark:text-gray-300 rounded-lg bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] transition-colors cursor-pointer"
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
									>
										Cancel
									</motion.button>
								</div>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Chart and Metrics Display */}
			{tractionData?.update?.length > 0 && (
				<motion.div
					className="rounded-lg bg-[var(--background-primary)] overflow-hidden"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.2 }}
				>
					<div className="p-6">
						<div className="flex items-center gap-3 mb-6">
							<h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
								Traction Metrics (Growth Trends)
							</h2>
							<TrendingUp className="w-6 h-6 text-blue-600" />
						</div>

						<div className="h-80 mb-6">
							<ResponsiveContainer width="100%" height="100%">
								<LineChart data={formatChartData()}>
									<CartesianGrid strokeDasharray="3 3" className="opacity-30" />
									<XAxis
										dataKey="date"
										className="text-sm text-gray-600 dark:text-gray-400"
									/>
									<YAxis className="text-sm text-gray-600 dark:text-gray-400" />
									<Tooltip
										contentStyle={{
											backgroundColor: "rgb(31 41 55)",
											border: "none",
											borderRadius: "8px",
											color: "white",
										}}
										formatter={(value, name) => [
											name === "revenue"
												? formatCurrency(value)
												: formatNumber(value),
											name === "revenue" ? "Revenue" : "Users",
										]}
									/>
									<Legend />
									<Line
										type="monotone"
										dataKey="revenue"
										stroke="#10b981"
										strokeWidth={3}
										dot={{ fill: "#10b981", strokeWidth: 2, r: 6 }}
										name="Revenue"
									/>
									<Line
										type="monotone"
										dataKey="users"
										stroke="#3b82f6"
										strokeWidth={3}
										dot={{ fill: "#3b82f6", strokeWidth: 2, r: 6 }}
										name="Users"
									/>
								</LineChart>
							</ResponsiveContainer>
						</div>

						{/* Metrics Summary */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
							<motion.div
								className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg"
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.3, delay: 0.4 }}
							>
								<div className="flex items-center justify-center gap-2 mb-2">
									<Users className="w-5 h-5 text-blue-600" />
									<h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
										Total Users
									</h4>
								</div>
								<p className="text-2xl font-bold text-gray-800 dark:text-gray-200">
									{formatNumber(tractionData.allUsers)}
								</p>
							</motion.div>

							<motion.div
								className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg"
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.3, delay: 0.5 }}
							>
								<div className="flex items-center justify-center gap-2 mb-2">
									<DollarSign className="w-5 h-5 text-green-600" />
									<h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
										Latest Revenue
									</h4>
								</div>
								<p className="text-2xl font-bold text-gray-800 dark:text-gray-200">
									{formatCurrency(
										tractionData.update[tractionData.update.length - 1]
											?.revenue || 0
									)}
								</p>
							</motion.div>
						</div>
					</div>
				</motion.div>
			)}

			{/* No Data State */}
			{!tractionData?.update?.length && !loading && (
				<motion.div
					className="text-center py-12 shadow-lg bg-[var(--background-primary)] rounded-lg"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.5 }}
				>
					<TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
					<h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-2">
						No Traction Data Available
					</h3>
					<p className="text-gray-600 dark:text-gray-400 mb-6">
						Start tracking your startup's growth by adding your first traction
						update.
					</p>
					<motion.button
						onClick={() => setShowUpdatePopup(true)}
						className="bg-[var(--background-secondary)] hover:bg-[var(--background-tertiary)] text-white py-2 px-6 rounded-lg font-medium transition-colors cursor-pointer"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						Add First Update
					</motion.button>
				</motion.div>
			)}
		</motion.div>
	);
};

export default TractionUpdate;
