import { Building, MapPin, Calendar, ChevronRight } from "lucide-react";
import { formatDate, formatCurrency } from "@/lib/utils";

export default function StartupsInvestedSection({
	startups,
	isPrivate,
	theme,
	id,
}) {
	// Filter startups based on profile type
	const filteredStartups =
		startups?.filter((startup) => (isPrivate ? true : !startup.isPrivate)) ||
		[];

	if (filteredStartups.length === 0) return null;

	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		
		>
			<h2 className="text-xl font-semibold mb-4">Startups Invested</h2>

			<div className="space-y-4">
				{filteredStartups.map((startup) => (
					<div
						key={startup._id || startup.id}
						className="border border-white/20 rounded-lg p-4 hover:bg-muted/10 transition-colors"
					>
						<div className="flex items-start gap-4">
							<div className="h-16 w-16 rounded-md bg-muted flex items-center justify-center overflow-hidden flex-shrink-0">
								{startup.logo ? (
									<img
										src={startup.logo || "/placeholder.svg"}
										alt={startup.name}
										className="h-full w-full object-cover"
									/>
								) : (
									<Building className="h-8 w-8 text-muted-foreground" />
								)}
							</div>

							<div className="flex-1 min-w-0">
								<div className="flex items-start justify-between">
									<div>
										<h3 className="font-medium">{startup.name}</h3>
										<p className="text-sm text-muted-foreground">
											{startup.description}
										</p>

										<div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mt-2">
											{startup.location && (
												<span className="flex items-center">
													<MapPin className="h-3 w-3 mr-1" />
													{startup.location}
												</span>
											)}

											{startup.investmentDate && (
												<span className="flex items-center">
													<Calendar className="h-3 w-3 mr-1" />
													Invested {formatDate(startup.investmentDate)}
												</span>
											)}
										</div>
									</div>

									<ChevronRight className="h-5 w-5 text-muted-foreground" />
								</div>

								{/* Investment details - shown differently based on profile type */}
								{isPrivate ? (
									<div className="grid grid-cols-2 gap-3 mt-3">
										{startup.investmentAmount && (
											<div className="bg-muted/30 p-2 rounded-md">
												<p className="text-xs text-muted-foreground">
													Investment
												</p>
												<p className="text-sm font-medium">
													{formatCurrency(startup.investmentAmount)}
												</p>
											</div>
										)}

										{startup.equity && (
											<div className="bg-muted/30 p-2 rounded-md">
												<p className="text-xs text-muted-foreground">Equity</p>
												<p className="text-sm font-medium">{startup.equity}%</p>
											</div>
										)}

										{startup.valuation && (
											<div className="bg-muted/30 p-2 rounded-md">
												<p className="text-xs text-muted-foreground">
													Valuation
												</p>
												<p className="text-sm font-medium">
													{formatCurrency(startup.valuation)}
												</p>
											</div>
										)}

										{startup.returns && (
											<div className="bg-muted/30 p-2 rounded-md">
												<p className="text-xs text-muted-foreground">Returns</p>
												<p className="text-sm font-medium">
													{startup.returns}x
												</p>
											</div>
										)}
									</div>
								) : (
									<div className="flex flex-wrap gap-2 mt-3">
										{startup.sector && (
											<span className="bg-muted/30 px-2 py-1 rounded-md text-xs">
												{startup.sector}
											</span>
										)}

										{startup.stage && (
											<span className="bg-muted/30 px-2 py-1 rounded-md text-xs">
												{startup.stage}
											</span>
										)}
									</div>
								)}
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
