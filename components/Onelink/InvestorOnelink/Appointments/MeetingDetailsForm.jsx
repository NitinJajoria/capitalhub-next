import { motion } from "framer-motion";
import { FileText, Upload, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function MeetingDetailsForm({ appointmentData, updateAppointmentData }) {
	const handleFileUpload = (event) => {
		const files = Array.from(event.target.files);
		const newFiles = files.map((file) => ({
			id: Date.now() + Math.random(),
			name: file.name,
			size: file.size,
			type: file.type,
			file: file,
		}));

		updateAppointmentData({
			uploadedFiles: [...appointmentData.uploadedFiles, ...newFiles],
		});
	};

	const removeFile = (fileId) => {
		updateAppointmentData({
			uploadedFiles: appointmentData.uploadedFiles.filter(
				(f) => f.id !== fileId
			),
		});
	};

	const formatFileSize = (bytes) => {
		if (bytes === 0) return "0 Bytes";
		const k = 1024;
		const sizes = ["Bytes", "KB", "MB", "GB"];
		const i = Math.floor(Math.log(bytes) / Math.log(k));
		return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
	};

	return (
		<div className="space-y-6">
			{/* Meeting Title */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
					<CardHeader className="pb-4">
						<CardTitle className="text-white flex items-center gap-2">
							<FileText className="h-5 w-5 text-lime-400" />
							Meeting Details
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<div>
							<Label className="text-gray-300 text-sm mb-2 block">
								Meeting Title *
							</Label>
							<Input
								value={appointmentData.meetingTitle}
								onChange={(e) =>
									updateAppointmentData({ meetingTitle: e.target.value })
								}
								className="bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-lime-400 focus:ring-lime-400/20"
								placeholder="Enter meeting title"
							/>
						</div>
					</CardContent>
				</Card>
			</motion.div>

			{/* Agenda */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.1 }}
			>
				<Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
					<CardHeader className="pb-4">
						<CardTitle className="text-white text-lg">Meeting Agenda</CardTitle>
					</CardHeader>
					<CardContent>
						<div>
							<Label className="text-gray-300 text-sm mb-2 block">
								Agenda & Notes
							</Label>
							<Textarea
								value={appointmentData.agenda}
								onChange={(e) =>
									updateAppointmentData({ agenda: e.target.value })
								}
								className="bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-lime-400 focus:ring-lime-400/20 min-h-[120px] resize-none"
								placeholder="Enter meeting agenda, discussion points, or any notes..."
							/>
						</div>
					</CardContent>
				</Card>
			</motion.div>

			{/* File Upload */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.2 }}
			>
				<Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm">
					<CardHeader className="pb-4">
						<CardTitle className="text-white flex items-center gap-2">
							<Upload className="h-5 w-5 text-lime-400" />
							File Attachments
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						{/* Upload Area */}
						<div className="relative">
							<input
								type="file"
								multiple
								onChange={handleFileUpload}
								className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
								accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
							/>
							<div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-lime-400/50 transition-colors duration-200">
								<Upload className="h-12 w-12 text-lime-400 mx-auto mb-4" />
								<p className="text-white font-medium mb-1">
									Drop files here or click to upload
								</p>
								<p className="text-gray-400 text-sm">
									PDF, DOC, TXT, JPG, PNG (Max 10MB each)
								</p>
							</div>
						</div>

						{/* Uploaded Files List */}
						{appointmentData.uploadedFiles.length > 0 && (
							<div className="space-y-2">
								<Label className="text-gray-300 text-sm">
									Uploaded Files ({appointmentData.uploadedFiles.length})
								</Label>
								<div className="space-y-2 max-h-40 overflow-y-auto">
									{appointmentData.uploadedFiles.map((file) => (
										<motion.div
											key={file.id}
											initial={{ opacity: 0, scale: 0.95 }}
											animate={{ opacity: 1, scale: 1 }}
											exit={{ opacity: 0, scale: 0.95 }}
											className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg"
										>
											<div className="flex items-center gap-3">
												<FileText className="h-4 w-4 text-lime-400 flex-shrink-0" />
												<div className="min-w-0">
													<p className="text-white text-sm font-medium truncate">
														{file.name}
													</p>
													<p className="text-gray-400 text-xs">
														{formatFileSize(file.size)}
													</p>
												</div>
											</div>
											<Button
												variant="ghost"
												size="icon"
												onClick={() => removeFile(file.id)}
												className="text-gray-400 hover:text-red-400 hover:bg-red-400/10 flex-shrink-0"
											>
												<X className="h-4 w-4" />
											</Button>
										</motion.div>
									))}
								</div>
							</div>
						)}
					</CardContent>
				</Card>
			</motion.div>

			{/* Meeting Summary */}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5, delay: 0.3 }}
			>
				<Card className="bg-gradient-to-r from-lime-500/10 to-green-500/10 border-lime-500/20">
					<CardHeader className="pb-4">
						<CardTitle className="text-white text-lg">
							Meeting Summary
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-3">
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
							<div>
								<p className="text-gray-400">Title</p>
								<p className="text-white font-medium">
									{appointmentData.meetingTitle || "Not set"}
								</p>
							</div>
							<div>
								<p className="text-gray-400">Files</p>
								<p className="text-white font-medium">
									{appointmentData.uploadedFiles.length} file(s)
								</p>
							</div>
						</div>
						{appointmentData.agenda && (
							<div>
								<p className="text-gray-400 text-sm mb-1">Agenda Preview</p>
								<p className="text-white text-sm line-clamp-3">
									{appointmentData.agenda}
								</p>
							</div>
						)}
					</CardContent>
				</Card>
			</motion.div>
		</div>
	);
}
