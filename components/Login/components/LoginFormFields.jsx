"use client";

import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import AuthError from "@/components/Auth/AuthError";

const LoginFormFields = ({
	loginMethod,
	inputValues,
	handleInputChange,
	register,
	errors,
	authError,
}) => {
	return (
		<>
			{authError && <AuthError error={authError} className="mb-4" />}

			{loginMethod === "email" ? (
				<>
					<div className="mb-4">
						<Input
							type="text"
							name="identifier"
							placeholder="Username or Email"
							value={inputValues.identifier}
							onChange={handleInputChange}
							className="bg-slate-100 dark:bg-slate-800 border-none h-12"
							required
							{...(register && register("identifier"))}
						/>
						{errors?.identifier && (
							<p className="text-sm text-red-500 mt-1">
								{errors.identifier.message}
							</p>
						)}
					</div>
					<div className="mb-6">
						<Input
							type="password"
							name="password"
							placeholder="Password"
							value={inputValues.password}
							onChange={handleInputChange}
							className="bg-slate-100 dark:bg-slate-800 border-none h-12"
							required
							{...(register && register("password"))}
						/>
						{errors?.password && (
							<p className="text-sm text-red-500 mt-1">
								{errors.password.message}
							</p>
						)}
					</div>
				</>
			) : (
				<div className="mb-6">
					<div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-md h-12 px-3 mb-6">
						<div className="flex items-center mr-2">
							<span className="ml-2 text-slate-600 dark:text-slate-400">
								+91
							</span>
						</div>
						<Input
							type="tel"
							name="phone"
							placeholder="Mobile Number"
							value={inputValues.phone}
							onChange={handleInputChange}
							className="bg-transparent border-none h-full focus-visible:ring-0 focus-visible:ring-offset-0"
							required
						/>
					</div>
				</div>
			)}

			{/* <div className="flex items-center justify-between mb-6">
				<div className="flex items-center space-x-2">
					<Checkbox id="stay-signed" />
					<label
						htmlFor="stay-signed"
						className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-600 dark:text-slate-400"
					>
						Stay signed in
					</label>
				</div>

				{loginMethod === "email" && (
					<Link
						href="/forgot-password"
						className="text-sm text-blue-500 hover:underline"
					>
						Forgot Password?
					</Link>
				)}
			</div> */}
		</>
	);
};

export default LoginFormFields;
