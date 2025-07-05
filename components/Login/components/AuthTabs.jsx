"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const AuthTabs = ({ userType, setUserType }) => {
	return (
		<div className="mb-6">
			<Tabs
				defaultValue="startup"
				value={userType}
				onValueChange={setUserType}
				className="w-full"
			>
				<TabsList className="grid w-full grid-cols-2 gap-4 mb-8 rounded-full">
					<TabsTrigger
						value="startup"
						className="h-[36px] data-[state=active]:bg-orange-500 data-[state=active]:text-white dark:data-[state=active]:bg-orange-500 rounded-full cursor-pointer"
					>
						Start Up
					</TabsTrigger>
					<TabsTrigger
						value="investor"
						className="h-[36px] data-[state=active]:bg-lime-400 data-[state=active]:text-slate-800 dark:data-[state=active]:bg-lime-400 rounded-full cursor-pointer"
					>
						Investor
					</TabsTrigger>
				</TabsList>
			</Tabs>
		</div>
	);
};

export default AuthTabs;
