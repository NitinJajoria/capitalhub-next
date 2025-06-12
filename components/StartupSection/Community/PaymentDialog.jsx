"use client";

import { useState, useEffect } from "react";
import { CreditCard, Lock } from "lucide-react";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PaymentDialog({
	isOpen,
	onClose,
	onProceed,
	communityDetails,
	user,
}) {
	const [formData, setFormData] = useState({
		name: user?.name || "",
		email: user?.email || "",
		mobile: user?.mobile || "",
	});
	const [isFormValid, setIsFormValid] = useState(false);

	useEffect(() => {
		const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
		const isValid =
			formData.name.trim().length >= 3 &&
			validateEmail(formData.email.trim()) &&
			/^[0-9]{10}$/.test(formData.mobile);

		setIsFormValid(isValid);
	}, [formData]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!isFormValid) {
			toast({
				title: "Invalid form data",
				description: "Please fill all fields correctly",
				variant: "destructive",
			});
			return;
		}

		onProceed(formData);
	};

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>Join {communityDetails?.name}</DialogTitle>
					<DialogDescription>
						Complete your payment to join this community
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="name">Name</Label>
						<Input
							id="name"
							name="name"
							value={formData.name}
							onChange={handleChange}
							placeholder="Enter your name"
							required
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="email">Email</Label>
						<Input
							id="email"
							name="email"
							type="email"
							value={formData.email}
							onChange={handleChange}
							placeholder="Enter your email"
							required
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="mobile">Mobile Number</Label>
						<Input
							id="mobile"
							name="mobile"
							type="tel"
							value={formData.mobile}
							onChange={handleChange}
							placeholder="Enter 10-digit mobile number"
							pattern="[0-9]{10}"
							required
						/>
					</div>

					<div className="rounded-lg border p-4 space-y-2">
						<div className="flex justify-between">
							<span className="text-sm">Community Subscription</span>
							<span className="font-medium">₹{communityDetails?.amount}</span>
						</div>
						<div className="flex justify-between text-muted-foreground text-sm">
							<span>Platform fee</span>
							<span className="line-through">₹10</span>
						</div>
						<div className="border-t pt-2 mt-2 flex justify-between font-medium">
							<span>Total</span>
							<span>₹{communityDetails?.amount}</span>
						</div>
					</div>

					<div className="flex items-center gap-2 text-xs text-muted-foreground">
						<Lock className="h-3 w-3" />
						<span>Payments are 100% secure & encrypted</span>
					</div>

					<DialogFooter>
						<Button type="button" variant="outline" onClick={onClose}>
							Cancel
						</Button>
						<Button type="submit" disabled={!isFormValid} className="gap-2">
							<CreditCard className="h-4 w-4" />
							Proceed to Payment
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
