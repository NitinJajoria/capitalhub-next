import { Card, CardContent } from "@/components/ui/card";
function EmailCard({ title, email, description }) {
	return (
		<Card className="bg-[var(--background-tertiary)] border-none">
			<CardContent className="p-4">
				<h4 className="font-medium mb-1">{title}</h4>
				<a
					href={`mailto:${email}`}
					className="text-orange-500 hover:underline block mb-2"
				>
					{email}
				</a>
				<p className="text-sm text-gray-400">{description}</p>
			</CardContent>
		</Card>
	);
}

export default EmailCard;