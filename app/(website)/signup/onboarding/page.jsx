"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import {
	Form,
	FormField,
	FormItem,
	FormLabel,
	FormControl,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardHeader,
	CardTitle,
	CardContent,
	CardFooter,
} from "@/components/ui/card";
import {
	Select,
	SelectTrigger,
	SelectContent,
	SelectItem,
	SelectValue,
} from "@/components/ui/select";

const isValidUrl = (url) => {
	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
};

const basicSchema = z.object({
	firstName: z.string().min(1, "Required"),
	lastName: z.string().min(1, "Required"),
	email: z.string().email("Enter a valid email"),
	phone: z.string().optional(),
	linkedin: z
		.string()
		.optional()
		.refine((val) => !val || isValidUrl(val), {
			message: "Enter a valid URL",
		}),
});

const companySchema = z.object({
	companyLogo: z.string().optional(),
	companyName: z.string().min(2, "Required"),
	companySize: z.string().min(1, "Required"),
	industry: z.string().min(2, "Required"),
	stage: z.enum(["idea", "pre-revenue", "growth"], {
		errorMap: () => ({ message: "Select a stage" }),
	}),
	website: z
		.string()
		.optional()
		.refine((val) => !val || isValidUrl(val), {
			message: "Enter a valid URL",
		}),
	country: z.string().min(2, "Required"),
});

export default function OnboardingPage() {
	const [step, setStep] = useState(0);
	const [avatarDataUrl, setAvatarDataUrl] = useState(null);
	const [role, setRole] = useState("startup");
	const [isPending, setIsPending] = useState(false);

	const formBasic = useForm({
		resolver: zodResolver(basicSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			phone: "",
			linkedin: "",
		},
		mode: "onChange",
	});

	const formCompany = useForm({
		resolver: zodResolver(companySchema),
		defaultValues: {
			companyLogo: "",
			companyName: "",
			companySize: "",
			industry: "",
			stage: "",
			website: "",
			country: "",
		},
		mode: "onChange",
	});

	const handleLogoChange = async (file) => {
		if (!file) return;
		const reader = new FileReader();
		reader.onloadend = () => {
			const base64 = reader.result;
			formCompany.setValue("companyLogo", String(base64), {
				shouldValidate: true,
			});
		};
		reader.readAsDataURL(file);
	};

	const nextStep = async () => {
		const valid = await formBasic.trigger();
		if (!valid) {
			alert("Please complete required basic details");
			return;
		}
		setStep(1);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const prevStep = () => {
		setStep(0);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const finish = async () => {
		const valid = await formCompany.trigger();
		if (!valid) {
			alert("Please complete required company details");
			return;
		}
		setIsPending(true);
		const payload = {
			...formBasic.getValues(),
			...formCompany.getValues(),
			role,
			profilePicture: avatarDataUrl || null,
		};
		console.log("Registration payload:", payload);
		// Simulate API call
		setTimeout(() => {
			alert("Account created successfully!");
			setIsPending(false);
		}, 1000);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 dark:from-slate-950 dark:to-slate-900">
			<header className="max-w-6xl mx-auto p-4 flex justify-between items-center">
				<button className="flex items-center text-primary">
					<ArrowLeft className="mr-2" />
					Back
				</button>
				<div className="text-sm text-slate-600 dark:text-slate-400">
					Step {step + 1} of 2
				</div>
			</header>

			<main className="max-w-4xl mx-auto p-4">
				<Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border-0 shadow-xl">
					<CardHeader>
						<CardTitle className="text-2xl">
							{step === 0 ? "Basic Details" : "Company Details"}
						</CardTitle>
					</CardHeader>
					<CardContent>
						{step === 0 ? (
							<Form {...formBasic}>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<FormField
										control={formBasic.control}
										name="firstName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>First name</FormLabel>
												<FormControl>
													<Input placeholder="John" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={formBasic.control}
										name="lastName"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Last name</FormLabel>
												<FormControl>
													<Input placeholder="Doe" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={formBasic.control}
										name="email"
										render={({ field }) => (
											<FormItem className="md:col-span-2">
												<FormLabel>Email</FormLabel>
												<FormControl>
													<Input
														type="email"
														placeholder="name@example.com"
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={formBasic.control}
										name="phone"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Phone (optional)</FormLabel>
												<FormControl>
													<Input placeholder="+91 98765 43210" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
									<FormField
										control={formBasic.control}
										name="linkedin"
										render={({ field }) => (
											<FormItem>
												<FormLabel>LinkedIn profile URL (optional)</FormLabel>
												<FormControl>
													<Input
														placeholder="https://www.linkedin.com/in/username"
														{...field}
													/>
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</Form>
						) : (
							<Form {...formCompany}>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div className="md:col-span-2">
										<FormLabel>Company logo (optional)</FormLabel>
										<div className="flex items-center gap-4 mt-2">
											<div className="size-16 flex-shrink-0 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700">
												{formCompany.watch("companyLogo") ? (
													<img
														src={formCompany.watch("companyLogo")}
														alt="Logo"
														className="object-cover w-16 h-16"
													/>
												) : (
													<div className="w-16 h-16 flex items-center justify-center text-slate-500 text-xs">
														N/A
													</div>
												)}
											</div>
											<Input
												type="file"
												accept="image/*"
												onChange={(e) => handleLogoChange(e.target.files?.[0])}
												className="cursor-pointer"
											/>
										</div>
									</div>

									<div>
										<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
											Company name
										</label>
										<Input
											placeholder="Acme Inc."
											value={formCompany.watch("companyName")}
											onChange={(e) =>
												formCompany.setValue("companyName", e.target.value, {
													shouldValidate: true,
												})
											}
											className="mt-2"
										/>
										{formCompany.formState.errors.companyName && (
											<p className="text-sm text-red-500 mt-1">
												{formCompany.formState.errors.companyName.message}
											</p>
										)}
									</div>

									<div>
										<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
											Company size
										</label>
										<Select
											value={formCompany.watch("companySize")}
											onValueChange={(value) =>
												formCompany.setValue("companySize", value, {
													shouldValidate: true,
												})
											}
										>
											<SelectTrigger className="w-full bg-white dark:bg-slate-900 mt-2">
												<SelectValue placeholder="Select size" />
											</SelectTrigger>
											<SelectContent className="bg-white dark:bg-slate-900">
												<SelectItem value="1-10">1-10</SelectItem>
												<SelectItem value="11-50">11-50</SelectItem>
												<SelectItem value="51-200">51-200</SelectItem>
												<SelectItem value="200+">200+</SelectItem>
											</SelectContent>
										</Select>
										{formCompany.formState.errors.companySize && (
											<p className="text-sm text-red-500 mt-1">
												{formCompany.formState.errors.companySize.message}
											</p>
										)}
									</div>

									<div>
										<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
											Industry
										</label>
										<Input
											placeholder="Fintech, Healthtech, etc."
											value={formCompany.watch("industry")}
											onChange={(e) =>
												formCompany.setValue("industry", e.target.value, {
													shouldValidate: true,
												})
											}
											className="mt-2"
										/>
										{formCompany.formState.errors.industry && (
											<p className="text-sm text-red-500 mt-1">
												{formCompany.formState.errors.industry.message}
											</p>
										)}
									</div>

									<div>
										<label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
											Stage
										</label>
										<Select
											value={formCompany.watch("stage")}
											onValueChange={(value) =>
												formCompany.setValue("stage", value, {
													shouldValidate: true,
												})
											}
										>
											<SelectTrigger className="w-full bg-white dark:bg-slate-900 mt-2">
												<SelectValue placeholder="Select stage" />
											</SelectTrigger>
											<SelectContent className="bg-white dark:bg-slate-900">
												<SelectItem value="idea">Idea</SelectItem>
												<SelectItem value="pre-revenue">Pre Revenue</SelectItem>
												<SelectItem value="growth">Growth</SelectItem>
											</SelectContent>
										</Select>
										{formCompany.formState.errors.stage && (
											<p className="text-sm text-red-500 mt-1">
												{formCompany.formState.errors.stage.message}
											</p>
										)}
									</div>

									<FormField
										control={formCompany.control}
										name="website"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Website URL (optional)</FormLabel>
												<FormControl>
													<Input placeholder="https://company.com" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>

									<FormField
										control={formCompany.control}
										name="country"
										render={({ field }) => (
											<FormItem>
												<FormLabel>Location</FormLabel>
												<FormControl>
													<Input placeholder="Bangalore" {...field} />
												</FormControl>
												<FormMessage />
											</FormItem>
										)}
									/>
								</div>
							</Form>
						)}
					</CardContent>
					<CardFooter className="flex justify-between">
						{step === 0 ? (
							<>
								<div />
								<Button onClick={nextStep} className="rounded-full px-6 py-2">
									Next
								</Button>
							</>
						) : (
							<>
								<Button
									variant="outline"
									onClick={prevStep}
									className="rounded-full px-6 py-2"
								>
									Back
								</Button>
								<Button
									onClick={finish}
									disabled={isPending}
									className="rounded-full px-6 py-2"
								>
									{isPending ? "Submitting..." : "Complete"}
								</Button>
							</>
						)}
					</CardFooter>
				</Card>
			</main>
		</div>
	);
}
