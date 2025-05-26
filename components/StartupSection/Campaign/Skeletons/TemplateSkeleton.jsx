export function TemplateSkeleton({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="border rounded-lg p-6 animate-pulse">
          <div className="h-6 w-3/4 bg-muted rounded mb-4" />
          <div className="space-y-2 mb-4">
            <div className="h-4 w-full bg-muted rounded" />
            <div className="h-4 w-2/3 bg-muted rounded" />
          </div>
          <div className="flex justify-between items-center pt-4">
            <div className="h-9 w-24 bg-muted rounded" />
            <div className="flex space-x-2">
              <div className="h-8 w-8 bg-muted rounded-full" />
              <div className="h-8 w-8 bg-muted rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
