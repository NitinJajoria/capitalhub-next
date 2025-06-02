import {
	MapPin,
	Calendar,
	LineChartIcon as ChartLine,
	Building,
	Globe,
	Linkedin,
	Twitter,
	Instagram,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function CompanySection({ companyData, isPrivate, theme, id }) {
	if (!companyData) return null;

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">Company</h2>

			<div className="space-y-4">
				<div className="flex items-center gap-4">
					<div className="h-16 w-16 rounded-md bg-muted flex items-center justify-center overflow-hidden">
						{companyData.logo ? (
							<img
								src={companyData.logo || "/placeholder.svg"}
								alt={companyData.company || companyData.companyName}
								className="h-full w-full object-cover"
							/>
						) : (
							<Building className="h-8 w-8 text-muted-foreground" />
						)}
					</div>

					<div>
						<h3 className="text-lg font-medium">
							{companyData.company || companyData.companyName || "Royce"}
						</h3>
						<div className="flex items-center text-sm text-muted-foreground">
							<MapPin className="h-4 w-4 mr-1" />
							<span>{companyData.location || "New Delhi"}</span>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
					{companyData.startedAtDate && (
						<div className="flex items-center gap-2  bg-[var(--background-secondary)] p-3 rounded-lg">
							<Calendar className="h-5 w-5 text-primary" />
							<div>
								<p className="text-xs text-muted-foreground">Founded in</p>
								<p className="font-medium">
									{formatDate(companyData.startedAtDate, "year")}
								</p>
							</div>
						</div>
					)}

					{companyData.stage && (
						<div className="flex items-center gap-2  bg-[var(--background-secondary)] p-3 rounded-lg">
							<ChartLine className="h-5 w-5 text-blue-500" />
							<div>
								<p className="text-xs text-muted-foreground">Stage</p>
								<p className="font-medium">{companyData.stage}</p>
							</div>
						</div>
					)}

					{companyData.sector && (
						<div className="flex items-center gap-2  bg-[var(--background-secondary)] p-3 rounded-lg">
							<Building className="h-5 w-5 text-green-500" />
							<div>
								<p className="text-xs text-muted-foreground">Sector</p>
								<p className="font-medium">{companyData.sector}</p>
							</div>
						</div>
					)}
				</div>

				{isPrivate && companyData.description && (
					<div className="mt-4">
						<h4 className="text-sm font-medium mb-2">Description</h4>
						<p className="text-sm">{companyData.description}</p>
					</div>
				)}

				{/* Company metrics - only shown in private profile */}
				{isPrivate && companyData.colorCard && (
					<div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
						{companyData.colorCard.total_investment && (
							<div className=" bg-[var(--background-secondary)] p-3 rounded-lg">
								<p className="text-xs text-muted-foreground">
									Total Investment
								</p>
								<p className="font-medium">
									₹{companyData.colorCard.total_investment}
								</p>
							</div>
						)}

						{companyData.colorCard.valuation && (
							<div className=" bg-[var(--background-secondary)] p-3 rounded-lg">
								<p className="text-xs text-muted-foreground">Valuation</p>
								<p className="font-medium">
									₹{companyData.colorCard.valuation}
								</p>
							</div>
						)}

						{companyData.colorCard.last_year_revenue && (
							<div className=" bg-[var(--background-secondary)] p-3 rounded-lg">
								<p className="text-xs text-muted-foreground">
									Last Year Revenue
								</p>
								<p className="font-medium">
									₹{companyData.colorCard.last_year_revenue}
								</p>
							</div>
						)}

						{companyData.colorCard.target && (
							<div className="bg-[var(--background-secondary)] p-3 rounded-lg">
								<p className="text-xs text-muted-foreground">Target</p>
								<p className="font-medium">₹{companyData.colorCard.target}</p>
							</div>
						)}
					</div>
				)}

				{/* Social links */}
				{companyData.socialLinks && (
					<div className="flex gap-3 mt-4">
						{companyData.socialLinks.website && (
							<a
								href={companyData.socialLinks.website}
								target="_blank"
								rel="noopener noreferrer"
								className="h-8 w-8 rounded-full bg-[var(--background-secondary)] flex items-center justify-center hover:bg-muted"
							>
								<Globe className="h-4 w-4" />
							</a>
						)}

						{companyData.socialLinks.linkedin && (
							<a
								href={companyData.socialLinks.linkedin}
								target="_blank"
								rel="noopener noreferrer"
								className="h-8 w-8 rounded-full bg-[var(--background-secondary)] flex items-center justify-center hover:bg-muted"
							>
								<Linkedin className="h-4 w-4" />
							</a>
						)}

						{companyData.socialLinks.twitter && (
							<a
								href={companyData.socialLinks.twitter}
								target="_blank"
								rel="noopener noreferrer"
								className="h-8 w-8 rounded-full bg-[var(--background-secondary)] flex items-center justify-center hover:bg-muted"
							>
								<Twitter className="h-4 w-4" />
							</a>
						)}

						{companyData.socialLinks.instagram && (
							<a
								href={companyData.socialLinks.instagram}
								target="_blank"
								rel="noopener noreferrer"
								className="h-8 w-8 rounded-full bg-[var(--background-secondary)] flex items-center justify-center hover:bg-muted"
							>
								<Instagram className="h-4 w-4" />
							</a>
						)}
					</div>
				)}
			</div>
		</section>
	);
}
