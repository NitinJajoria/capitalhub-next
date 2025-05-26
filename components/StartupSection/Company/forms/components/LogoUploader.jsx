import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

export default function LogoUploader({ initialLogo, onChange }) {
	const [preview, setPreview] = useState(initialLogo || "");
	const [error, setError] = useState("");

	useEffect(() => {
		if (initialLogo) {
			setPreview(initialLogo);
		}
	}, [initialLogo]);

	const handleFileChange = (e) => {
		const file = e.target.files[0];
		if (!file) return;

		if (!file.type.startsWith("image/")) {
			setError("Please select an image file");
			return;
		}

		if (file.size > 1024 * 1024) {
			setError("Image size should be less than 1MB");
			return;
		}

		setError("");

		const reader = new FileReader();
		reader.onload = (event) => {
			const base64String = event.target.result;
			setPreview(base64String);
			onChange(base64String);
		};
		reader.readAsDataURL(file);
	};

	return (
		<div className="space-y-4 mb-10">
			<div className="flex flex-col items-center">
				<Label htmlFor="company-logo" className="mb-2">
					Company Logo
				</Label>

				{preview ? (
					<div className="relative mb-4">
						<div className="w-24 h-24 rounded-full overflow-hidden border-2 border-orange-500 flex items-center justify-center bg-white">
							<img
								src={preview}
								alt="Company Logo"
								className="max-w-full max-h-full object-contain"
							/>
						</div>
					</div>
				) : (
					<div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center bg-gray-100 mb-4">
						<span className="text-gray-500">Logo</span>
					</div>
				)}

				<Button
					type="button"
					onClick={() => document.getElementById("company-logo").click()}
					variant="outline"
					className="flex items-center bg-[var(--background-tertiary)] border-white/20 cursor-pointer"
				>
					<Upload className="mr-2 h-4 w-4" />
					Upload Logo
				</Button>

				<input
					id="company-logo"
					type="file"
					accept="image/*"
					onChange={handleFileChange}
					className="hidden"
				/>

				{error && <p className="text-red-500 text-sm mt-2">{error}</p>}
			</div>
		</div>
	);
}
