"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Calendar } from "lucide-react";

export default function DocumentsTab({ deal }) {
	const formatDate = (dateString) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const handleDocumentClick = (doc) => {
		if (doc.fileUrl) {
			window.open(doc.fileUrl, "_blank");
		}
	};

	return (
		<div className="space-y-6">
			<Card className="bg-[var(--background-primary)] border-white/20">
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<FileText className="w-5 h-5 text-lime-500" />
						Documents & Resources
					</CardTitle>
				</CardHeader>
				<CardContent>
					{deal.documents && deal.documents.length > 0 ? (
						<div className="space-y-3">
							{deal.documents.map((doc, index) => (
								<div
									key={index}
									className="flex items-center justify-between p-4 bg-[var(--background-secondary)] rounded-lg"
									onClick={() => handleDocumentClick(doc)}
								>
									<div className="flex items-center gap-3">
										<FileText className="w-5 h-5" />
										<div>
											<div className="font-medium">{doc.fileName}</div>
											<div className="text-sm capitalize">
												{doc.folderName}
											</div>
										</div>
									</div>
									<Button variant="outline" size="sm" className="hover:bg-[var(--background-primary)] border-white/20 gap-2 cursor-pointer">
										<Download className="w-4 h-4" />
										Download
									</Button>
								</div>
							))}
						</div>
					) : (
						<div className="text-center py-8 text-gray-500">
							<FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
							<p>No documents available yet</p>
						</div>
					)}
				</CardContent>
			</Card>

			{deal.upcomingPitchDay && (
				<Card className="bg-[var(--background-primary)] border-white/20">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<Calendar className="w-5 h-5 text-lime-500" />
							Upcoming Pitch Day
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="bg-[var(--background-secondary)] p-4 rounded-lg">
							<div className="flex items-center gap-2 mb-2">
								<Calendar className="w-4 h-4 text-lime-600" />
								<span className="font-medium">
									{formatDate(deal.upcomingPitchDay.startTime)}
								</span>
							</div>
							<p className="mb-4">{deal.upcomingPitchDay.description}</p>
							<Button className="bg-lime-500 hover:bg-lime-600 cursor-pointer">
								Register for Pitch Day
							</Button>
						</div>
					</CardContent>
				</Card>
			)}
		</div>
	);
}
