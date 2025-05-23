"use client";

import { useState } from "react";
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
import { Upload, FolderOpen, ChevronLeft } from "lucide-react";

import UploadDocumentDialog from "@/components/StartupSection/Company/documentation/UploadDocumentDialog.jsx";
import FolderView from "@/components/StartupSection/Company/documentation/FolderView.jsx";
import FolderCard from "@/components/StartupSection/Company/documentation/CustomFolderContainer/FolderCard.jsx";

// Pre-existing folders - these are fixed
const preExistingFolders = [
	{ id: "pitchdeck", name: "Pitch Deck", count: 1, icon: "presentation" },
	{ id: "business", name: "Business", count: 1, icon: "chart" },
	{ id: "kycdetails", name: "KYC Details", count: 0, icon: "identity" },
	{ id: "legal", name: "Legal And Compliance", count: 1, icon: "legal" },
	{ id: "pitchrecordings", name: "Pitch Recordings", count: 1, icon: "video" },
];

// Mock data for data room folders - in a real app, this would come from an API
const mockDataRoomFolders = [
	{ id: "financial", name: "Financial Reports", count: 3, icon: "default" },
	{ id: "marketing", name: "Marketing Materials", count: 2, icon: "default" },
	{ id: "contracts", name: "Contracts", count: 4, icon: "default" },
];

const mockDocuments = {
	pitchdeck: [
		{
			id: "doc1",
			name: "company_pitch_deck.pdf",
			type: "pdf",
			size: "2.4 MB",
			date: "2023-05-15",
			folder: "pitchdeck",
		},
	],
	business: [
		{
			id: "doc2",
			name: "business_plan_2023.pdf",
			type: "pdf",
			size: "3.1 MB",
			date: "2023-04-10",
			folder: "business",
		},
	],
	kycdetails: [],
	legal: [
		{
			id: "doc3",
			name: "compliance_report.pdf",
			type: "pdf",
			size: "1.8 MB",
			date: "2023-06-22",
			folder: "legal",
		},
	],
	pitchrecordings: [
		{
			id: "doc4",
			name: "investor_pitch_recording.mp4",
			type: "video",
			size: "15.7 MB",
			date: "2023-07-05",
			folder: "pitch recordings",
		},
	],
	financial: [
		{
			id: "doc5",
			name: "q1_financial_report.pdf",
			type: "pdf",
			size: "1.2 MB",
			date: "2023-03-31",
			folder: "financial",
		},
		{
			id: "doc6",
			name: "q2_financial_report.pdf",
			type: "pdf",
			size: "1.3 MB",
			date: "2023-06-30",
			folder: "financial",
		},
		{
			id: "doc7",
			name: "annual_budget.xlsx",
			type: "spreadsheet",
			size: "0.8 MB",
			date: "2023-01-15",
			folder: "financial",
		},
	],
	marketing: [
		{
			id: "doc8",
			name: "brand_guidelines.pdf",
			type: "pdf",
			size: "4.5 MB",
			date: "2023-02-10",
			folder: "marketing",
		},
		{
			id: "doc9",
			name: "marketing_assets.zip",
			type: "archive",
			size: "12.7 MB",
			date: "2023-04-22",
			folder: "marketing",
		},
	],
	contracts: [
		{
			id: "doc10",
			name: "vendor_agreement.pdf",
			type: "pdf",
			size: "0.9 MB",
			date: "2023-05-18",
			folder: "contracts",
		},
		{
			id: "doc11",
			name: "employee_contracts.pdf",
			type: "pdf",
			size: "2.1 MB",
			date: "2023-03-05",
			folder: "contracts",
		},
		{
			id: "doc12",
			name: "office_lease.pdf",
			type: "pdf",
			size: "1.7 MB",
			date: "2023-01-30",
			folder: "contracts",
		},
		{
			id: "doc13",
			name: "nda_template.docx",
			type: "document",
			size: "0.3 MB",
			date: "2023-06-12",
			folder: "contracts",
		},
	],
};

export default function DocumentationTab() {
	const [activeTab, setActiveTab] = useState("pre-existing");
	const [showUploadDialog, setShowUploadDialog] = useState(false);
	const [currentFolder, setCurrentFolder] = useState(null);
	const [dataRoomFolders, setDataRoomFolders] = useState(mockDataRoomFolders);
	const [documents, setDocuments] = useState(mockDocuments);

	// Get the appropriate folders based on the active tab
	const getFolders = () => {
		if (activeTab === "pre-existing") {
			return preExistingFolders;
		} else {
			return dataRoomFolders;
		}
	};

	// Get documents for current folder
	const currentDocuments = currentFolder
		? documents[currentFolder.id] || []
		: [];

	const handleFolderClick = (folder) => {
		setCurrentFolder(folder);
	};

	const handleBackToFolders = () => {
		setCurrentFolder(null);
	};

	const handleUploadComplete = (folder, newDocuments, isNewFolder) => {
		// In a real app, this would refresh data from the API
		setShowUploadDialog(false);

		if (isNewFolder) {
			// Add the new folder to the data room
			setDataRoomFolders((prevFolders) => [
				...prevFolders,
				{ ...folder, count: newDocuments.length },
			]);
		} else {
			// Update document count for existing folder
			if (activeTab === "pre-existing") {
				// For pre-existing folders, we don't modify the folder structure
				// but we do update the documents
			} else {
				setDataRoomFolders((prevFolders) =>
					prevFolders.map((f) =>
						f.id === folder.id
							? { ...f, count: (f.count || 0) + newDocuments.length }
							: f
					)
				);
			}
		}

		// Add new documents to the folder
		setDocuments((prevDocuments) => ({
			...prevDocuments,
			[folder.id]: [...(prevDocuments[folder.id] || []), ...newDocuments],
		}));
	};

	const handleDeleteDocument = (docId) => {
		// In a real app, this would call an API to delete the document
		if (!currentFolder) return;

		// Remove document from state
		setDocuments((prevDocuments) => ({
			...prevDocuments,
			[currentFolder.id]: prevDocuments[currentFolder.id].filter(
				(doc) => doc.id !== docId
			),
		}));

		// Update folder count
		if (activeTab === "pre-existing") {
			// We don't modify the pre-existing folder structure
		} else {
			setDataRoomFolders((prevFolders) =>
				prevFolders.map((f) =>
					f.id === currentFolder.id
						? { ...f, count: Math.max(0, f.count - 1) }
						: f
				)
			);
		}
	};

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
													{currentFolder && (
														<Button
															variant="outline"
															size="sm"
															onClick={handleBackToFolders}
															className="flex items-center border-none bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
														>
															<ChevronLeft className="mr-1 h-4 w-4" />
															Back
														</Button>
													)}
												</div>
												<FolderView
													folderName={currentFolder.name}
													documents={currentDocuments}
													onDeleteDocument={handleDeleteDocument}
												/>
											</>
										) : (
											<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
												{preExistingFolders.map((folder) => (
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
													{currentFolder && (
														<Button
															variant="outline"
															size="sm"
															onClick={handleBackToFolders}
															className="flex items-center border-none bg-[var(--background-tertiary)] hover:bg-[var(--background-secondary)] cursor-pointer"
														>
															<ChevronLeft className="mr-1 h-4 w-4" />
															Back
														</Button>
													)}
												</div>
												<FolderView
													folderName={currentFolder.name}
													documents={currentDocuments}
													onDeleteDocument={handleDeleteDocument}
												/>
											</>
										) : dataRoomFolders.length === 0 ? (
											<div className="flex items-center justify-center h-40 border-2 border-dashed  border-white/20 bg-[var(--background-tertiary)] rounded-lg">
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
											<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-">
												{getFolders().map((folder) => (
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
				preExistingFolders={preExistingFolders}
				dataRoomFolders={dataRoomFolders}
				currentFolder={currentFolder}
				activeTab={activeTab}
				onUploadComplete={handleUploadComplete}
			/>
		</div>
	);
}
