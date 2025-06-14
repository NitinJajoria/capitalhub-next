"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Upload, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import toast from "react-hot-toast";
import CommunitySizeSelector from "@/components/StartupSection/Community/CommunitySizeSelector.jsx";

export default function CreateCommunityPage() {
	const router = useRouter();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [communityName, setCommunityName] = useState("");
	const [communitySize, setCommunitySize] = useState("");
	const [isFree, setIsFree] = useState(true);
	const [subscriptionAmount, setSubscriptionAmount] = useState("");
	const [imageFile, setImageFile] = useState(null);
	const [previewUrl, setPreviewUrl] = useState("");

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (!file) return;

		setImageFile(file);
		const url = URL.createObjectURL(file);
		setPreviewUrl(url);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!communityName) {
			toast.error("Please enter a community name");
			return;
		}

		if (!communitySize) {
			toast.error("Please select a community size");
			return;
		}

		if (
			!isFree &&
			(!subscriptionAmount || Number.parseFloat(subscriptionAmount) <= 0)
		) {
			toast.error("Please enter a valid subscription amount");
			return;
		}

		setIsSubmitting(true);

		try {
			// Simulate API call
			await new Promise((resolve) => setTimeout(resolve, 2000));
			toast.success("Your community has been created!");
			// Redirect to the community page
			router.push("/startup/community/my-communities");
		} catch (error) {
			toast.error("Failed to create community");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="max-w-5xl mx-auto">
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="space-y-4"
			>
				<div>
					<h1 className="text-3xl font-bold mb-2">Create Community</h1>
					<p className="text-muted-foreground">
						Create a new community to connect with people who share your
						interests
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-8">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.2 }}
					>
						<Card className="overflow-hidden bg-[var(--background-primary)] border-white/20">
							<div className="bg-muted relative flex items-center justify-center">
								{previewUrl ? (
									<img
										src={previewUrl || "/placeholder.svg"}
										alt="Community preview"
										className="w-full h-full max-w-[300px] max-h-[300px] object-cover"
									/>
								) : (
									<div className="text-center p-8">
										<div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
											<Upload className="h-8 w-8 text-primary" />
										</div>
										<p className="text-muted-foreground">
											Upload community image
										</p>
									</div>
								)}

								<input
									type="file"
									id="communityImage"
									accept="image/*"
									className="absolute inset-0 opacity-0 cursor-pointer"
									onChange={handleImageChange}
								/>
							</div>

							<CardContent className="p-4">
								<h2 className="font-semibold text-lg mb-1">
									{communityName || "Community Name"}
								</h2>
								<p className="text-sm text-muted-foreground">
									{communitySize || "Select community size"}
								</p>
								<div className="mt-2 text-sm">
									{isFree ? (
										<span className="text-green-500">Free to join</span>
									) : (
										<span>Subscription: ₹{subscriptionAmount || "0"}</span>
									)}
								</div>
							</CardContent>
						</Card>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.3 }}
					>
						<form onSubmit={handleSubmit} className="flex flex-col space-y-6">
							<div className="space-y-2">
								<Label htmlFor="communityName">Community Name</Label>
								<Input
									id="communityName"
									value={communityName}
									onChange={(e) => setCommunityName(e.target.value)}
									placeholder="Enter community name"
									className="border-white/20 bg-[var(--background-primary)] focus-visible:ring-orange-500"
								/>
							</div>

							<div className="space-y-2">
								<Label>Community Size</Label>
								<CommunitySizeSelector
									selectedSize={communitySize}
									onSizeChange={setCommunitySize}
								/>
							</div>

							<div className="space-y-2">
								<div className="w-fit flex items-center gap-8 justify-between">
									<Label htmlFor="isFree">Free Community</Label>
									<Switch
										id="isFree"
										checked={isFree}
										onCheckedChange={setIsFree}
									/>
								</div>

								{!isFree && (
									<div className="pt-2 space-y-2">
										<Label htmlFor="subscriptionAmount">
											Subscription Amount (₹)
										</Label>
										<Input
											id="subscriptionAmount"
											type="number"
											value={subscriptionAmount}
											onChange={(e) => setSubscriptionAmount(e.target.value)}
											placeholder="Enter amount"
											min="1"
											className="border-white/20 bg-[var(--background-primary)] focus-visible:ring-orange-500"
										/>
									</div>
								)}
							</div>

							<Button
								type="submit"
								disabled={isSubmitting}
								className="w-fit mx-auto bg-orange-500 hover:bg-orange-600 cursor-pointer rounded-full"
							>
								{isSubmitting ? (
									<>
										<motion.div
											animate={{ rotate: 360 }}
											transition={{
												duration: 1,
												repeat: Number.POSITIVE_INFINITY,
												ease: "linear",
											}}
											className="mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full"
										/>
										Creating...
									</>
								) : (
									<>
										<Check className="mr-2 h-4 w-4" />
										Create Community
									</>
								)}
							</Button>
						</form>
					</motion.div>
				</div>
			</motion.div>
		</div>
	);
}
