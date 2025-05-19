"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Check, Clock, Play } from "lucide-react";
import { runCampaign } from "@/lib/campaignService.js";
import { dialogVariants } from "@/lib/animations.js";
import { ScheduleCampaignPopup } from "@/components/StartupSection/Campaign/Popup/ScheduleCampaignPopup.jsx";

export function SuccessPopup({ open, onOpenChange, campaignId, onSuccess }) {
	const [showScheduleModal, setShowScheduleModal] = useState(false);
	const [processing, setProcessing] = useState(false);
	const user =
		typeof window !== "undefined"
			? JSON.parse(localStorage.getItem("loggedInUser") || "{}")
			: {};

	const handleRunCampaign = async () => {
		if (!campaignId) return;

		if (user.subscriptionType !== "Pro") {
			toast.error(
				"Subscription Required - Please subscribe to Pro plan to run campaigns"
			);
			return;
		}

		try {
			setProcessing(true);
			const response = await runCampaign(campaignId);

			if (response.status === 200) {
				toast.success("Campaign started successfully");
				onOpenChange(false);
				onSuccess();
			} else {
				toast.error(response.message || "Failed to start campaign");
			}
		} catch (error) {
			console.error("Error running campaign:", error);
			toast.error("An error occurred while starting the campaign");
		} finally {
			setProcessing(false);
		}
	};

	const handleScheduleCampaign = () => {
		if (user.subscriptionType !== "Pro") {
			toast.error(
				"Subscription Required - Please subscribe to Pro plan to schedule campaigns"
			);
			return;
		}

		setShowScheduleModal(true);
	};

	const handleSaveAsDraft = () => {
		onOpenChange(false);
		onSuccess();
	};

	return (
		<>
			<Dialog open={open} onOpenChange={onOpenChange}>
				<DialogContent className="sm:max-w-[425px]">
					<motion.div
						variants={dialogVariants}
						initial="hidden"
						animate="visible"
						exit="exit"
					>
						<DialogHeader>
							<DialogTitle className="text-center">
								Campaign Created Successfully!
							</DialogTitle>
						</DialogHeader>

						<div className="flex justify-center my-6">
							<div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
								<Check className="h-8 w-8 text-green-600" />
							</div>
						</div>

						<p className="text-center text-muted-foreground mb-6">
							What would you like to do with this campaign?
						</p>

						<div className="space-y-3">
							<Button
								variant="outline"
								className="w-full justify-start"
								onClick={handleSaveAsDraft}
							>
								<Check className="mr-2 h-4 w-4" />
								Save as Draft
							</Button>

							<Button
								variant="outline"
								className="w-full justify-start"
								onClick={handleScheduleCampaign}
							>
								<Clock className="mr-2 h-4 w-4" />
								Schedule Campaign
							</Button>

							<Button
								className="w-full justify-start bg-orange-500 hover:bg-orange-600"
								onClick={handleRunCampaign}
								disabled={processing}
							>
								{processing ? (
									<div className="flex items-center">
										<svg
											className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
										>
											<circle
												className="opacity-25"
												cx="12"
												cy="12"
												r="10"
												stroke="currentColor"
												strokeWidth="4"
											></circle>
											<path
												className="opacity-75"
												fill="currentColor"
												d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
											></path>
										</svg>
										Processing...
									</div>
								) : (
									<>
										<Play className="mr-2 h-4 w-4" />
										Run Campaign Now
									</>
								)}
							</Button>
						</div>
					</motion.div>
				</DialogContent>
			</Dialog>

			<ScheduleCampaignPopup
				open={showScheduleModal}
				onOpenChange={setShowScheduleModal}
				campaignId={campaignId}
				onSuccess={() => {
					onOpenChange(false);
					onSuccess();
				}}
			/>
		</>
	);
}
