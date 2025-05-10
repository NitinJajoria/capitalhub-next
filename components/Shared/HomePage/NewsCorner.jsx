"use client";

import { motion } from "framer-motion";

export default function NewsCorner({ pageTheme = "startup" }) {
	const themeColor = pageTheme === "startup" ? "orange" : "lime";

	return (
		<motion.div
			className="bg-[var(--background-primary)] rounded-lg overflow-hidden"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			<div className="p-4">
				<h2 className="text-xl font-bold mb-4">News Corner</h2>

				<div className="space-y-4">
					<div className="rounded-lg overflow-hidden">
						<div className="relative">
							<img
								src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6VK636KKerzAykNdYgwNswExLI6chA.png"
								alt="Google and Apple logos"
								className="w-full h-48 object-cover"
							/>
							<div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
								NEWS
							</div>
						</div>
						<div className="p-3 bg-muted/30">
							<h3 className="font-semibold mb-1">
								Google's next iPhone surprise may not be an app
							</h3>
							<p className="text-sm text-muted-foreground">
								You can run from Gemini, but you can't hide
							</p>
							<a href="#" className="text-sm text-blue-500 mt-2 inline-block">
								Read more
							</a>
						</div>
					</div>

					<div className="rounded-lg overflow-hidden">
						<div className="p-3 bg-muted/30">
							<h3 className="font-semibold mb-1">
								Trump takes another shot at Fed Chair Jerome Powell: 'I have a
								guy in the Fed that I'm not a huge fan of'
							</h3>
						</div>
					</div>

					<div className="rounded-lg overflow-hidden">
						<div className="p-3 bg-muted/30">
							<h3 className="font-semibold mb-1">
								War is Over: Internet Freedom
							</h3>
						</div>
					</div>
				</div>
			</div>
		</motion.div>
	);
}
