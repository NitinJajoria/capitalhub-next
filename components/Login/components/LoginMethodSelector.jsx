// "use client";

// import { Button } from "@/components/ui/button";
// import { cn } from "@/lib/utils";

// const LoginMethodSelector = ({ userType, loginMethod, setLoginMethod }) => {
// 	const bgColor = userType === "startup" ? "bg-orange-500" : "bg-lime-400";
// 	return (
// 		<div className="flex justify-center mb-6">
// 			<Button
// 				variant="outline"
// 				className={cn(
// 					"mr-2 rounded-full",
// 					loginMethod === "email" ? bgColor : "bg-slate-100"
// 				)}
// 				onClick={() => setLoginMethod("email")}
// 			>
// 				Use Username/Email
// 			</Button>
// 			<Button
// 				variant="outline"
// 				className={cn(
// 					"rounded-full",
// 					loginMethod === "mobile" && "bg-slate-100 dark:bg-slate-800"
// 				)}
// 				onClick={() => setLoginMethod("mobile")}
// 			>
// 				Use Mobile Number
// 			</Button>
// 		</div>
// 	);
// };

// export default LoginMethodSelector;

"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LoginMethodSelector = ({ userType, loginMethod, setLoginMethod }) => {
	const bgColor =
		userType === "startup" ? "bg-orange-500" : "bg-lime-400 text-black";
	return (
		<div className="flex justify-center mb-6">
			<Button
				variant="default"
				className={cn(
					"mr-2 rounded-full cursor-pointer",
					loginMethod === "email" ? bgColor : "bg-white/10"
				)}
				onClick={() => setLoginMethod("email")}
			>
				Use Username/Email
			</Button>
			<Button
				variant="default"
				className={cn(
					"rounded-full cursor-pointer",
					loginMethod === "mobile" ? bgColor : "bg-white/10"
				)}
				onClick={() => setLoginMethod("mobile")}
			>
				Use Mobile Number
			</Button>
		</div>
	);
};

export default LoginMethodSelector;
