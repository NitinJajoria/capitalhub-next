"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function VCCard({
	vc,
	selectable = false,
	selected = false,
	onSelect,
	type,
}) {
	return (
		<div
			className={`border rounded-lg overflow-hidden bg-[var(--background-primary)] mb-6 transition-all ${
				selected
					? type === "investor"
						? "border-lime-500"
						: "border-orange-500"
					: "border-none"
			}`}
		>
			<div className="p-6">
				<div className="flex items-start gap-4">
					<div className="flex-1">
						<div className="flex justify-between items-start border-b border-white/20 pb-4">
							<div className="flex gap-4 items-center">
								{selectable && (
									<Checkbox
										checked={selected}
										onCheckedChange={() => onSelect(vc.id)}
										className={
											selected
												? type === "investor"
													? "border-lime-500 data-[state=checked]:bg-lime-500"
													: "border-orange-500 data-[state=checked]:bg-orange-500"
												: ""
										}
									/>
								)}

								<div className="w-16 h-16 relative rounded-lg overflow-hidden flex-shrink-0">
									<Image
										src={vc.logo || "/placeholder.svg?height=64&width=64"}
										alt={vc.name}
										width={64}
										height={64}
										className="object-cover"
									/>
								</div>

								<div>
									<h3 className="text-xl font-bold">{vc.name}</h3>
									<p className="text-gray-400">{vc.location}</p>
								</div>
							</div>

							<div className="text-right">
								<div className="text-sm text-gray-400">Ticket Size</div>
								<div className="font-semibold">{vc.ticketSize}</div>
							</div>
						</div>

						<div className="mt-4">
							<h4 className="text-sm text-gray-400 mb-2">Stage Focus</h4>
							<div className="flex flex-wrap gap-2">
								{vc.stageFocus.map((stage, index) => (
									<span
										key={index}
										className="bg-purple-900/50 text-purple-300 text-xs px-3 py-1 rounded-full"
									>
										{stage}
									</span>
								))}
							</div>
						</div>

						<div className="mt-4">
							<h4 className="text-sm text-gray-400 mb-2">Sector Focus</h4>
							<div className="flex flex-wrap gap-2">
								{vc.sectorFocus.map((sector, index) => (
									<span
										key={index}
										className="bg-purple-900/50 text-purple-300 text-xs px-3 py-1 rounded-full"
									>
										{sector}
									</span>
								))}
							</div>
						</div>

						<div className="mt-4 flex justify-end">
							<Button className="bg-purple-600 hover:bg-purple-700">
								Know more
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
