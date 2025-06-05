import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Trash2, ArrowLeft, FileText, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

// Mock data for demonstration
const mockData = [
	{
		_id: "1",
		fileName: "company_pitch_2024.mp4",
		videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
		fileUrl:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1742622109/undefined/onelinkPitch/bj9xcydtdsdc6cqwwvlz.webp",
		userId: "user123",
	},
	{
		_id: "2",
		fileName: "startup_presentation.mp4",
		videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
		fileUrl:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1742622109/undefined/onelinkPitch/bj9xcydtdsdc6cqwwvlz.webp",
		userId: "user123",
	},
	{
		_id: "3",
		fileName: "investor_demo_recording.mp4",
		videoUrl: "https://www.youtube.com/watch?v=L_jWHffIx5E",
		fileUrl:
			"https://res.cloudinary.com/drjt9guif/image/upload/v1742622109/undefined/onelinkPitch/bj9xcydtdsdc6cqwwvlz.webp",
		userId: "user456",
	},
];

const VideoModal = ({ videoUrl, onClose }) => {
	const videoId = videoUrl?.split("v=")[1]?.split("&")[0];

	return (
		<AnimatePresence>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
				onClick={onClose}
			>
				<motion.div
					initial={{ scale: 0.5, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					exit={{ scale: 0.5, opacity: 0 }}
					transition={{ type: "spring", damping: 25, stiffness: 300 }}
					className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden"
					onClick={(e) => e.stopPropagation()}
				>
					<Button
						variant="ghost"
						size="icon"
						className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
						onClick={onClose}
					>
						<X className="h-6 w-6" />
					</Button>
					<iframe
						className="w-full h-full"
						src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
						title="YouTube video player"
						frameBorder="0"
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
					/>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	);
};

const LoadingSpinner = () => (
	<div className="flex justify-center items-center py-12">
		<motion.div
			initial={{ opacity: 0, scale: 0.8 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 0.5 }}
			className="text-center"
		>
			<Loader className="h-12 w-12 text-orange-400 animate-spin mx-auto mb-4" />
			<p className="text-white text-lg">Loading Pitch Recordings...</p>
		</motion.div>
	</div>
);

const PitchRecordings = ({
	folderName = "onelinkpitch",
	userId,
	currentUser,
}) => {
	const [data, setData] = useState([]);
	const [deleteDoc, setDeleteDoc] = useState(false);
	const [loading, setLoading] = useState(true);
	const [selectedVideo, setSelectedVideo] = useState(null);
	const [deletingId, setDeletingId] = useState(null);

	// Simulate API call
	useEffect(() => {
		const fetchData = async () => {
			setLoading(true);
			// Simulate API delay
			await new Promise((resolve) => setTimeout(resolve, 1000));
			setData(mockData);
			setLoading(false);
		};
		fetchData();
	}, [userId, folderName, deleteDoc]);

	const handleDeleteDoc = async (id) => {
		setDeletingId(id);
		// Simulate delete API call
		await new Promise((resolve) => setTimeout(resolve, 500));
		setData((prev) => prev.filter((item) => item._id !== id));
		setDeleteDoc(true);
		setDeletingId(null);

		// Auto-hide success message
		setTimeout(() => setDeleteDoc(false), 3000);
	};

	const renderVideo = (videoUrl, thumbnailUrl) => {
		const videoId = videoUrl?.split("v=")[1]?.split("&")[0];
		if (videoId) {
			const thumbnail =
				thumbnailUrl ||
				`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

			return (
				<motion.div
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					className="relative group cursor-pointer rounded-t-lg overflow-hidden bg-gray-100 aspect-video"
					onClick={() => setSelectedVideo(videoUrl)}
				>
					<img
						src={thumbnail}
						alt="Video Thumbnail"
						className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
					/>
					<div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
						<motion.div
							initial={{ scale: 0.8 }}
							whileHover={{ scale: 1.1 }}
							className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg"
						>
							<Play className="h-8 w-8 text-white ml-1" fill="currentColor" />
						</motion.div>
					</div>
					<div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
						<div className="bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
							Click to play
						</div>
					</div>
				</motion.div>
			);
		}
		return null;
	};

	const getDisplayFileName = (fileName) => {
		const fileNameParts = fileName.split("_");
		return fileNameParts[fileNameParts.length - 1].replace(/\.[^/.]+$/, "");
	};

	const canDelete =
		currentUser?._id && window?.location?.pathname?.includes("documentation");

	return (
		<div className="w-full p-8">
			{/* Header */}
			<motion.div
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				className="flex items-center justify-between mb-8"
			>
				<div className="flex items-center gap-4">
					<h1 className="text-3xl font-bold">Pitch Recordings</h1>
				</div>
			</motion.div>

			{/* Content */}
			{loading ? (
				<LoadingSpinner />
			) : (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.2 }}
					className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
				>
					{data.map((item, index) => {
						// const displayedFileName = getDisplayFileName(item.fileName);
						const displayedFileName = item.fileName;
						const isDeleting = deletingId === item._id;
						const canDeleteThis = canDelete && currentUser._id === item.userId;

						return (
							<motion.div
								key={item._id}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1 }}
								layout
							>
								<Card className="group hover:shadow-lg transition-all duration-300 border-[var(--background-primary)] hover:border-orange-500 overflow-hidden">
									<CardContent className="p-0">
										{item.videoUrl ? (
											<div className="relative">
												{renderVideo(item.videoUrl, item.fileUrl)}

												{/* File info overlay */}
												<div className="p-4 bg-[var(--background-primary)]">
													<div className="flex items-center justify-between">
														<div className="flex items-center gap-2 min-w-0">
															<FileText className="h-4 w-4 text-orange-500 flex-shrink-0" />
															<h6 className="text-sm font-medium truncate">
																{displayedFileName}
															</h6>
														</div>

														{canDeleteThis && (
															<motion.div
																initial={{ opacity: 0, scale: 0.8 }}
																animate={{ opacity: 1, scale: 1 }}
																transition={{ delay: 0.2 }}
															>
																<Button
																	variant="ghost"
																	size="sm"
																	className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2"
																	onClick={() => handleDeleteDoc(item._id)}
																	disabled={isDeleting}
																>
																	{isDeleting ? (
																		<motion.div
																			animate={{ rotate: 360 }}
																			transition={{
																				duration: 1,
																				repeat: Infinity,
																				ease: "linear",
																			}}
																			className="w-4 h-4 border-2 border-red-300 border-t-red-500 rounded-full"
																		/>
																	) : (
																		<Trash2 className="h-4 w-4" />
																	)}
																</Button>
															</motion.div>
														)}
													</div>
												</div>
											</div>
										) : (
											<div className="p-6 text-center">
												<FileText className="h-12 w-12 text-gray-400 mx-auto mb-2" />
												<p className="text-sm text-gray-600">
													{displayedFileName}
												</p>
											</div>
										)}
									</CardContent>
								</Card>
							</motion.div>
						);
					})}
				</motion.div>
			)}

			{/* Empty state */}
			{!loading && data.length === 0 && (
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					className="text-center py-16"
				>
					<div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
						<FileText className="h-12 w-12 text-gray-400" />
					</div>
					<h3 className="text-lg font-semibold text-gray-900 mb-2">
						No recordings found
					</h3>
					<p className="text-gray-600">
						Upload your first pitch recording to get started.
					</p>
				</motion.div>
			)}

			{/* Success Alert */}
			<AnimatePresence>
				{deleteDoc && (
					<motion.div
						initial={{ opacity: 0, y: 50, scale: 0.9 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: 50, scale: 0.9 }}
						className="fixed bottom-6 right-6 z-40"
					>
						<Alert className="border-green-200 bg-green-50">
							<AlertDescription className="text-green-800 font-medium">
								Document deleted successfully
							</AlertDescription>
						</Alert>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Video Modal */}
			{selectedVideo && (
				<VideoModal
					videoUrl={selectedVideo}
					onClose={() => setSelectedVideo(null)}
				/>
			)}
		</div>
	);
};

export default PitchRecordings;
