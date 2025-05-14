"use client";

import { useState, useCallback, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CreateProductPopup from "@/components/StartupSection/Spotlight/CreateSpotlightProduct/CreateSpotlightProduct.jsx";
import RequestCard from "@/components/StartupSection/Spotlight/ProductRequestPopup/RequestCard.jsx";
import EmptyState from "@/components/StartupSection/Spotlight/ProductRequestPopup/EmptyState.jsx";
import LoadingState from "@/components/StartupSection/Spotlight/ProductRequestPopup/LoadingState.jsx";

export default function ProductRequestPopup({
	open,
	onOpenChange,
	isAdmin = false,
	loading = false,
}) {
	// State
	const [remarkText, setRemarkText] = useState("");
	const [showRemarkInput, setShowRemarkInput] = useState(false);
	const [selectedRequestId, setSelectedRequestId] = useState(null);
	const [pendingAction, setPendingAction] = useState(null);
	const [editDialogOpen, setEditDialogOpen] = useState(false);
	const [selectedProduct, setSelectedProduct] = useState(null);
	const [activeTab, setActiveTab] = useState("all");

	// Sample data - in a real app, this would come from props or an API call
	const dummyData = {
		status: 200,
		spotlightProductRequests: [
			{
				isResubmission: false,
				_id: "67fe3c9e8836c0bba84255e2",
				productId: {
					_id: "67fe3c9e8836c0bba84255df",
					logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744714906/undefined/products/w0o6yta2drqfkeedcz7q.webp",
					title: "Product Request Test",
					tagline: "making start easy for a startup",
					tags: ["a"],
					industry: "AI/ML",
					monthlySubmissions: [
						{
							stageRank: {
								stage: "Early",
								rank: 1,
							},
							_id: "68232b386af7218a5d364447",
							month: 4,
							year: 2025,
							rank: 1,
							status: "approved",
						},
					],
				},
				requester: {
					_id: "671c86508a5567abe4bcf18b",
					firstName: "Nitin",
					lastName: "Kumar",
					profilePicture:
						"https://res.cloudinary.com/drjt9guif/image/upload/v1731063193/TheCapitalHub/startUps/logos/veyaynpessgiy6ifh9ul.webp",
				},
				requestStatus: "approved",
				createdAt: "2025-04-15T11:01:50.599Z",
				updatedAt: "2025-04-15T11:33:55.949Z",
				__v: 0,
				month: 4,
				year: 2025,
				remarkText:
					"This product looks great! Approved for the April 2025 showcase.",
			},
			// Adding more sample data for demonstration
			{
				isResubmission: true,
				_id: "67fe3c9e8836c0bba84255e3",
				productId: {
					_id: "67fe3c9e8836c0bba84255e0",
					logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744714906/undefined/products/w0o6yta2drqfkeedcz7q.webp",
					title: "AI Assistant Pro",
					tagline: "Intelligent assistance for everyone",
					tags: ["AI", "Assistant", "Productivity"],
					industry: "AI/ML",
					monthlySubmissions: [
						{
							stageRank: {
								stage: "Growth",
								rank: 2,
							},
							_id: "68232b386af7218a5d364448",
							month: 3,
							year: 2025,
							rank: 2,
							status: "rejected",
						},
						{
							stageRank: {
								stage: "Growth",
								rank: 3,
							},
							_id: "68232b386af7218a5d364449",
							month: 4,
							year: 2025,
							rank: 3,
							status: "pending",
						},
					],
				},
				requester: {
					_id: "671c86508a5567abe4bcf18c",
					firstName: "Jane",
					lastName: "Smith",
					profilePicture: "https://via.placeholder.com/150",
				},
				requestStatus: "pending",
				createdAt: "2025-04-10T09:30:20.599Z",
				updatedAt: "2025-04-10T09:30:20.599Z",
				__v: 0,
				month: 4,
				year: 2025,
			},
			{
				isResubmission: false,
				_id: "67fe3c9e8836c0bba84255e4",
				productId: {
					_id: "67fe3c9e8836c0bba84255e1",
					logo: "https://res.cloudinary.com/drjt9guif/image/upload/v1744714906/undefined/products/w0o6yta2drqfkeedcz7q.webp",
					title: "FinTrack",
					tagline: "Smart financial tracking for businesses",
					tags: ["Finance", "Business", "Analytics"],
					industry: "Fintech",
					monthlySubmissions: [
						{
							stageRank: {
								stage: "Early",
								rank: 4,
							},
							_id: "68232b386af7218a5d36444a",
							month: 4,
							year: 2025,
							rank: 4,
							status: "rejected",
						},
					],
				},
				requester: {
					_id: "671c86508a5567abe4bcf18d",
					firstName: "Alex",
					lastName: "Johnson",
					profilePicture: "https://via.placeholder.com/150",
				},
				requestStatus: "rejected",
				createdAt: "2025-04-05T14:45:30.599Z",
				updatedAt: "2025-04-07T10:15:40.599Z",
				__v: 0,
				month: 4,
				year: 2025,
				remarkText:
					"The product doesn't meet our current criteria. Please improve the value proposition and resubmit.",
			},
		],
		message: "Spotlight product requests fetched successfully",
	};

	const requests = dummyData.spotlightProductRequests;

	// Handlers
	const handleShowRemark = useCallback((requestId, action) => {
		setSelectedRequestId(requestId);
		setShowRemarkInput(true);
		setPendingAction(action);
	}, []);

	const handleSubmitWithRemark = useCallback(() => {
		// In a real app, this would call an API to update the request status
		console.log(
			`Updating request ${selectedRequestId} to ${pendingAction} with remark: ${remarkText}`
		);

		// Reset state
		setShowRemarkInput(false);
		setRemarkText("");
		setSelectedRequestId(null);
		setPendingAction(null);
	}, [selectedRequestId, pendingAction, remarkText]);

	const handleEditProduct = useCallback((product) => {
		setSelectedProduct(product);
		setEditDialogOpen(true);
	}, []);

	const handleProductUpdate = useCallback(async (updatedData) => {
		// In a real app, this would call an API to update the product
		console.log("Updated product data:", updatedData);

		// Close the edit dialog
		setEditDialogOpen(false);
		setSelectedProduct(null);
	}, []);

	const handleUpdateStatus = useCallback((requestId, action, remark = "") => {
		// In a real app, this would call an API to update the request status
		console.log(
			`Updating request ${requestId} to ${action} with remark: ${remark}`
		);
	}, []);

	// Derived state
	const filteredRequests = useMemo(() => {
		return activeTab === "all"
			? requests
			: requests.filter((request) => request.requestStatus === activeTab);
	}, [requests, activeTab]);

	const requestCountByStatus = useMemo(
		() => ({
			all: requests.length,
			pending: requests.filter((req) => req.requestStatus === "pending").length,
			approved: requests.filter((req) => req.requestStatus === "approved")
				.length,
			rejected: requests.filter((req) => req.requestStatus === "rejected")
				.length,
		}),
		[requests]
	);

	return (
		<>
			<Dialog open={open} onOpenChange={onOpenChange}>
				<DialogContent className="sm:max-w-5xl max-h-[85vh] overflow-hidden flex flex-col p-0 bg-[#11131a] border-none">
					<DialogHeader className="px-6 pt-6 pb-2">
						<DialogTitle className="text-2xl font-bold">
							Product Requests
						</DialogTitle>
					</DialogHeader>

					<Tabs
						defaultValue="all"
						value={activeTab}
						onValueChange={setActiveTab}
						className="px-6"
					>
						<TabsList className="grid grid-cols-4 mb-4">
							<TabsTrigger
								value="all"
								className="relative bg-[#1a1a1a] mr-8 rounded-full cursor-pointer hover:opacity-70 hover:scale-105"
							>
								All ( {requestCountByStatus.all})
								{/* <Badge
									variant="secondary"
									className="ml-1.5 absolute -top-1 -right-1 text-xs"
								>
									{requestCountByStatus.all}
								</Badge> */}
							</TabsTrigger>
							<TabsTrigger
								value="pending"
								className="relative bg-[#1a1a1a] mr-8 rounded-full cursor-pointer hover:opacity-70 hover:scale-105"
							>
								Pending ( {requestCountByStatus.pending})
								{/* <Badge
									variant="secondary"
									className="ml-1.5 absolute -top-1 -right-1 text-xs"
								>
									{requestCountByStatus.pending}
								</Badge> */}
							</TabsTrigger>
							<TabsTrigger
								value="approved"
								className="relative bg-[#1a1a1a] mr-8 rounded-full cursor-pointer hover:opacity-70 hover:scale-105"
							>
								Approved ( {requestCountByStatus.approved})
								{/* <Badge
									variant="secondary"
									className="ml-1.5 absolute -top-1 -right-1 text-xs"
								>
									{requestCountByStatus.approved}
								</Badge> */}
							</TabsTrigger>
							<TabsTrigger
								value="rejected"
								className="relative bg-[#1a1a1a] mr-8 rounded-full cursor-pointer hover:opacity-70 hover:scale-105"
							>
								Rejected ( {requestCountByStatus.rejected})
								{/* <Badge
									variant="secondary"
									className="ml-1.5 absolute -top-1 -right-1 text-xs"
								>
									{requestCountByStatus.rejected}
								</Badge> */}
							</TabsTrigger>
						</TabsList>
					</Tabs>

					<div className="flex-1 overflow-y-auto px-6 py-4">
						{loading ? (
							<LoadingState />
						) : filteredRequests.length === 0 ? (
							<EmptyState activeTab={activeTab} />
						) : (
							<AnimatePresence>
								<div className="space-y-4">
									{filteredRequests.map((request) => (
										<RequestCard
											key={request._id}
											request={request}
											isAdmin={isAdmin}
											showRemarkInput={
												showRemarkInput && selectedRequestId === request._id
											}
											remarkText={remarkText}
											setRemarkText={setRemarkText}
											pendingAction={pendingAction}
											onShowRemark={handleShowRemark}
											onSubmitWithRemark={handleSubmitWithRemark}
											onEditProduct={handleEditProduct}
											onCancelRemark={() => {
												setShowRemarkInput(false);
												setRemarkText("");
												setSelectedRequestId(null);
												setPendingAction(null);
											}}
										/>
									))}
								</div>
							</AnimatePresence>
						)}
					</div>
				</DialogContent>
			</Dialog>

			{/* Edit Product Dialog */}
			{selectedProduct && (
				<CreateProductPopup
					isOpen={editDialogOpen}
					onClose={() => setEditDialogOpen(false)}
					initialData={selectedProduct}
					onSubmit={handleProductUpdate}
					isEditing={true}
				/>
			)}
		</>
	);
}
