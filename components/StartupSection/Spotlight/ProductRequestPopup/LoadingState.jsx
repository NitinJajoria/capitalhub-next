"use client";

export default function LoadingState() {
	return (
		<div className="flex flex-col items-center justify-center py-12">
			<div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
			<p className="mt-4 text-muted-foreground">Loading requests...</p>
		</div>
	);
}
