"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "react-hot-toast";
import {
	Upload,
	FolderOpen,
	ChevronLeft,
	Loader2,
	AlertCircle,
} from "lucide-react";

import UploadDocumentDialog from "@/components/StartupSection/Company/documentation/UploadDocumentDialog.jsx";
import FolderView from "@/components/StartupSection/Company/documentation/FolderView.jsx";
import FolderCard from "@/components/StartupSection/Company/documentation/CustomFolderContainer/FolderCard.jsx";

// RTK Query hooks
import {
	useGetFolderByUserQuery,
	useGetDocumentsByUserMutation,
	useUploadDocumentMutation,
} from "@/redux/api/startupApi.js";

// Pre-existing folders - these are fixed
const preExistingFolders = [
	{ id: "pitchdeck", name: "Pitch Deck", count: 0, icon: "presentation" },
	{ id: "business", name: "Business", count: 0, icon: "chart" },
	{ id: "kycdetails", name: "KYC Details", count: 0, icon: "identity" },
	{ id: "legal", name: "Legal And Compliance", count: 0, icon: "legal" },
	{ id: "pitchrecordings", name: "Pitch Recordings", count: 0, icon: "video" },
];

export default function DocumentationTab() {
	const [activeTab, setActiveTab] = useState("pre-existing");
	const [showUploadDialog, setShowUploadDialog] = useState(false);
	const [currentFolder, setCurrentFolder] = useState(null);
	const [currentDocuments, setCurrentDocuments] = useState([]);
	const [loadingDocuments, setLoadingDocuments] = useState(false);

	// Get current user from Redux state
	const currentUser = useSelector((state) => state.auth?.user);
	const userId = currentUser?._id;

	// RTK Query hooks
	const {
		data: foldersData,
		isLoading: isLoadingFolders,
		isError: isFoldersError,
		error: foldersError,
		refetch: refetchFolders,
	} = useGetFolderByUserQuery(undefined, {
		skip: !userId,
	});

	const [getDocumentsByUser] = useGetDocumentsByUserMutation();
	const [uploadDocument] = useUploadDocumentMutation();

	// Process folders data
	const allFolders = foldersData?.data || [];

	// Separate pre-existing and data room folders
	const getProcessedFolders = () => {
		const preExistingFolderNames = preExistingFolders.map((f) =>
			f.id.toLowerCase()
		);

		// Update pre-existing folders with actual counts
		const updatedPreExistingFolders = preExistingFolders.map((preFolder) => {
			const apiFolder = allFolders.find(
				(folder) =>
					folder.folder_name?.toLowerCase() === preFolder.id.toLowerCase()
			);
			return {
				...preFolder,
				count: apiFolder?.documentCount || 0,
			};
		});

		// Get data room folders (folders not in pre-existing list)
		const dataRoomFolders = allFolders
			.filter(
				(folder) =>
					!preExistingFolderNames.includes(folder.folder_name?.toLowerCase())
			)
			.map((folder) => ({
				id: folder.folder_name,
				name: folder.folder_name,
				count: folder.documentCount || 0,
				icon: "default",
			}));

		return {
			preExisting: updatedPreExistingFolders,
			dataRoom: dataRoomFolders,
		};
	};

	const {
		preExisting: processedPreExistingFolders,
		dataRoom: dataRoomFolders,
	} = getProcessedFolders();

	// Get the appropriate folders based on the active tab
	const getFolders = () => {
		if (activeTab === "pre-existing") {
			return processedPreExistingFolders;
		} else {
			return dataRoomFolders;
		}
	};

	// Fetch documents for a specific folder
	const fetchDocuments = async (folder) => {
		if (!userId || !folder) return;

		try {
			setLoadingDocuments(true);
			const result = await getDocumentsByUser({
				userId,
				folder_name: folder.id,
			}).unwrap();

			setCurrentDocuments(result.data || []);
		} catch (error) {
			console.error("Failed to fetch documents:", error);
			toast.error("Something went wrong while loading documents.");
			setCurrentDocuments([]);
		} finally {
			setLoadingDocuments(false);
		}
	};

	const handleFolderClick = (folder) => {
		setCurrentFolder(folder);
		fetchDocuments(folder);
	};

	const handleBackToFolders = () => {
		setCurrentFolder(null);
		setCurrentDocuments([]);
	};

	const handleUploadComplete = async (folder, files, isNewFolder) => {
		if (!userId || !files || files.length === 0) return;

		try {
			const result = await uploadDocument({
				folder_name: folder.id || folder.name,
				files: files,
			}).unwrap();

			toast.success("Documents uploaded successfully");
			// Refresh folders data to update counts
			refetchFolders();

			// If we're currently viewing this folder, refresh the documents
			if (currentFolder && currentFolder.id === (folder.id || folder.name)) {
				fetchDocuments(folder);
			}

			setShowUploadDialog(false);
		} catch (error) {
			console.error("Failed to upload documents:", error);

			toast.error("Something went wrong while uploading documents.");
		}
	};

	const handleDeleteDocument = async (docId) => {
		// Need to implement this after creating the delete API.
		toast.success("Document deleted successfully");
	};

	// Loading skeleton for folders
	const FolderSkeleton = () => (
		<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
			{[...Array(6)].map((_, index) => (
				<div key={index} className="space-y-2">
					<Skeleton className="h-24 w-full rounded-lg bg-gray-800" />
					<Skeleton className="h-4 w-3/4 mx-auto bg-gray-800" />
				</div>
			))}
		</div>
	);

	// Error component
	const ErrorComponent = ({ error, onRetry }) => (
		<div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-red-500/20 bg-red-500/5 rounded-lg">
			<AlertCircle className="h-10 w-10 text-red-500 mb-2" />
			<p className="text-sm text-red-500 mb-2">Failed to load folders</p>
			<p className="text-xs text-muted-foreground mb-4">
				{error?.data?.message || "Something went wrong"}
			</p>
			<Button
				variant="outline"
				size="sm"
				onClick={onRetry}
				className="cursor-pointer bg-transparent"
			>
				Try Again
			</Button>
		</div>
	);

	return (
		<div className="space-y-6">
			<Card className="border-none bg-[var(--background-primary)]">
				<CardHeader className="flex md:flex-row gap-4 md:gap-0 items-center justify-between space-y-0 pb-2">
					<div>
						<CardTitle className="text-2xl text-center md:text-left">
							Documentation
						</CardTitle>
						<CardDescription className="text-sm">
							Manage your company documents
						</CardDescription>
					</div>
					<Button
						onClick={() => setShowUploadDialog(true)}
						className="bg-orange-500 hover:bg-orange-600 text-white cursor-pointer"
						disabled={isLoadingFolders}
					>
						<Upload className="mr-2 h-4 w-4" />
						Upload Document
					</Button>
				</CardHeader>
				<CardContent className="p-2 md:p-4 lg:p-6">
					<div className="flex flex-col space-y-4">
						<Tabs
							value={activeTab}
							onValueChange={setActiveTab}
							className="w-full"
						>
							<TabsList className="grid gap-2 md:gap-8 max-w-lg mx-auto h-fit grid-cols-2 bg-[var(--background-tertiary)] rounded-full">
								<TabsTrigger
									value="pre-existing"
									className={`h-[40px] text-base cursor-pointer rounded-full ${
										activeTab === "pre-existing"
											? "bg-orange-500 hover:bg-orange-600"
											: "bg-orange-500/20 hover:bg-orange-500/40"
									}`}
								>
									Pre-Existing <span className="hidden md:inline">Folders</span>
								</TabsTrigger>
								<TabsTrigger
									value="dataroom"
									className={`h-[40px] text-base cursor-pointer rounded-full ${
										activeTab === "dataroom"
											? "bg-orange-500 hover:bg-orange-600"
											: "bg-orange-500/20 hover:bg-orange-500/40"
									}`}
								>
									Data Room
								</TabsTrigger>
							</TabsList>

							<AnimatePresence mode="wait">
								<motion.div
									key={`${activeTab}-${currentFolder?.id || "none"}`}
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -10 }}
									transition={{ duration: 0.2 }}
								>
									<TabsContent value="pre-existing" className="mt-10 space-y-4">
										{currentFolder ? (
											<>
												{/* Navigation controls */}
												<div className="flex items-center justify-between">
													<Button
														variant="outline"
														size="sm"
														onClick={handleBackToFolders}
														className="flex items-center border-none bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
													>
														<ChevronLeft className="mr-1 h-4 w-4" />
														Back
													</Button>
												</div>
												{loadingDocuments ? (
													<div className="flex items-center justify-center h-40">
														<Loader2 className="h-8 w-8 animate-spin text-orange-500" />
														<span className="ml-2">Loading documents...</span>
													</div>
												) : (
													<FolderView
														folderName={currentFolder.name}
														documents={currentDocuments}
														onDeleteDocument={handleDeleteDocument}
													/>
												)}
											</>
										) : isLoadingFolders ? (
											<FolderSkeleton />
										) : isFoldersError ? (
											<ErrorComponent
												error={foldersError}
												onRetry={refetchFolders}
											/>
										) : (
											<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
												{processedPreExistingFolders.map((folder) => (
													<FolderCard
														key={folder.id}
														folder={folder}
														onClick={() => handleFolderClick(folder)}
													/>
												))}
											</div>
										)}
									</TabsContent>

									<TabsContent value="dataroom" className="mt-10 space-y-4">
										{currentFolder ? (
											<>
												{/* Navigation controls */}
												<div className="flex items-center justify-between">
													<Button
														variant="outline"
														size="sm"
														onClick={handleBackToFolders}
														className="flex items-center border-none bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
													>
														<ChevronLeft className="mr-1 h-4 w-4" />
														Back
													</Button>
												</div>
												{loadingDocuments ? (
													<div className="flex items-center justify-center h-40">
														<Loader2 className="h-8 w-8 animate-spin text-orange-500" />
														<span className="ml-2">Loading documents...</span>
													</div>
												) : (
													<FolderView
														folderName={currentFolder.name}
														documents={currentDocuments}
														onDeleteDocument={handleDeleteDocument}
													/>
												)}
											</>
										) : isLoadingFolders ? (
											<FolderSkeleton />
										) : isFoldersError ? (
											<ErrorComponent
												error={foldersError}
												onRetry={refetchFolders}
											/>
										) : dataRoomFolders.length === 0 ? (
											<div className="flex items-center justify-center h-40 border-2 border-dashed border-white/20 bg-[var(--background-tertiary)] rounded-lg">
												<div className="text-center">
													<FolderOpen className="mx-auto h-10 w-10 text-muted-foreground" />
													<p className="mt-2 text-sm text-muted-foreground">
														No folders in Data Room
													</p>
													<p className="text-xs text-muted-foreground">
														Upload a document to a new folder to create it here
													</p>
												</div>
											</div>
										) : (
											<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
												{dataRoomFolders.map((folder) => (
													<FolderCard
														key={folder.id}
														folder={folder}
														onClick={() => handleFolderClick(folder)}
													/>
												))}
											</div>
										)}
									</TabsContent>
								</motion.div>
							</AnimatePresence>
						</Tabs>
					</div>
				</CardContent>
			</Card>

			<UploadDocumentDialog
				open={showUploadDialog}
				onClose={() => setShowUploadDialog(false)}
				preExistingFolders={processedPreExistingFolders}
				dataRoomFolders={dataRoomFolders}
				currentFolder={currentFolder}
				activeTab={activeTab}
				onUploadComplete={handleUploadComplete}
			/>
		</div>
	);
}
