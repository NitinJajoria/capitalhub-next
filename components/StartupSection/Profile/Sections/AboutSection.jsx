export default function AboutSection({ userData, isPrivate, theme, id }) {
	return (
		<section
			id={id}
			className="bg-[var(--background-primary)] rounded-lg p-6 shadow-md"
		>
			<h2 className="text-xl font-semibold mb-4">About</h2>

			{isPrivate ? (
				// Private profile shows full bio
				<div className="prose dark:prose-invert max-w-none">
					<p>
						{userData?.bio ||
							"Full Stack Developer | MERN Stack | B.Tech @ DTU"}
					</p>

					{userData?.privateAbout && (
						<div className="mt-4 bg-muted/30 p-4 rounded-md border border-white/20">
							<h3 className="text-sm font-medium text-muted-foreground mb-2">
								Private Information
							</h3>
							<p>{userData.privateAbout}</p>
						</div>
					)}
				</div>
			) : (
				// Public profile shows limited bio
				<div className="prose dark:prose-invert max-w-none">
					<p>
						{userData?.publicBio ||
							userData?.bio ||
							"Full Stack Developer | MERN Stack | B.Tech @ DTU"}
					</p>
				</div>
			)}
		</section>
	);
}
