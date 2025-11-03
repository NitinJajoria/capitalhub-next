"use client";

import { useEffect, useRef, useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useVerifyEmailOtp } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";

export default function EmailOtpModal({
	open,
	onClose,
	email,
	onResend,
	onVerified,
	illustration,
}) {
	const [code, setCode] = useState(["", "", "", "", "", ""]);
	const { mutate: verifyOtp, isPending } = useVerifyEmailOtp();
    const inputRefs = useRef([]);

    useEffect(() => {
      // Focus first input when modal opens
      if (open) {
        setCode(["", "", "", "", "", ""]);
        setTimeout(() => {
          inputRefs.current[0]?.focus();
        }, 100);
      }
    }, [open]);

	const handleChange = (idx, value) => {
        if (!/^\d*$/.test(value)) return;
        const next = [...code];
        next[idx] = value.slice(-1);
        setCode(next);
        if (value && idx < code.length - 1) {
          inputRefs.current[idx + 1]?.focus();
        }
    };

    const handleKeyDown = (idx, e) => {
        if (e.key === "Backspace") {
          if (!code[idx] && idx > 0) {
            inputRefs.current[idx - 1]?.focus();
          }
        }
        // Handle paste CTRL/CMD+V of full code
        if (e.key === "v" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          navigator.clipboard.readText().then((text) => {
            const pasted = text.trim();
            if (/^\d+$/.test(pasted) && pasted.length === code.length) {
              const arr = pasted.split("").slice(0, code.length);
              setCode(arr);
              inputRefs.current[code.length - 1]?.focus();
            }
          });
        }
    };

	const handleVerify = () => {
		const joined = code.join("");
		if (joined.length !== 6) {
			toast.error("Please enter the 6-digit code");
			return;
		}
		verifyOtp(
			{ email, code: joined },
			{
				onSuccess: () => {
					toast.success("Email verified");
					onVerified?.();
					onClose?.();
				},
				onError: (err) => toast.error(err.message || "Verification failed"),
			}
		);
	};

	return (
		<Dialog open={open} onOpenChange={(v) => (!v ? onClose?.() : null)}>
			<DialogContent className="sm:max-w-[600px] bg-slate-800">
				<DialogHeader>
					<DialogTitle>We sent a verification code to your email</DialogTitle>
					<p className="text-sm text-slate-500">{email}</p>
				</DialogHeader>

				<div className="flex items-center gap-6 py-4">
					{illustration && (
						<div className="hidden md:block">
							<Image
								src={illustration}
								alt="Verification"
								width={160}
								height={160}
							/>
						</div>
					)}
						<div className="flex-1">
							<div className="flex gap-2 justify-start mb-3">
								{code.map((c, i) => (
									<input
										key={i}
										ref={(el) => (inputRefs.current[i] = el)}
										inputMode="numeric"
										pattern="[0-9]*"
										maxLength={1}
										className="w-12 h-12 border rounded-md text-center text-lg"
										value={c}
										onChange={(e) => handleChange(i, e.target.value)}
										onKeyDown={(e) => handleKeyDown(i, e)}
									/>
								))}
							</div>
							<button
								type="button"
								onClick={onResend}
								className="text-sm text-green-600 hover:underline"
							>
								Send the code again
							</button>
						</div>
					</div>

				<DialogFooter>
					<Button variant="ghost" onClick={onClose}>
						Close
					</Button>
					<Button onClick={handleVerify} disabled={isPending}>
						{isPending ? "Verifying..." : "Verify"}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
