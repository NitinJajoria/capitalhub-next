export function ListSkeleton({ rowCount = 3 }) {
	return (
		<>
			{Array.from({ length: rowCount }).map((_, index) => (
				<tr key={index} className="animate-pulse">
					<td className="p-4">
						<div className="h-4 w-4 bg-muted rounded" />
					</td>
					<td className="p-4">
						<div className="h-4 w-40 bg-muted rounded" />
					</td>
					<td className="p-4">
						<div className="h-4 w-10 bg-muted rounded" />
					</td>
					<td className="p-4">
						<div className="h-4 w-10 bg-muted rounded" />
					</td>
					<td className="p-4">
						<div className="h-4 w-20 bg-muted rounded" />
					</td>
					<td className="p-4">
						<div className="h-4 w-10 bg-muted rounded" />
					</td>
					<td className="p-4 text-right">
						<div className="flex justify-end space-x-2">
							<div className="h-8 w-8 bg-muted rounded-full" />
							<div className="h-8 w-8 bg-muted rounded-full" />
							<div className="h-8 w-8 bg-muted rounded-full" />
						</div>
					</td>
				</tr>
			))}
		</>
	);
}
