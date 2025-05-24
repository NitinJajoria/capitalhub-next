import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

function CategoryCard({ icon, title, description, onClick }) {
	return (
		<motion.div
			whileHover={{ scale: 1.03 }}
			whileTap={{ scale: 0.97 }}
			className="cursor-pointer"
			onClick={onClick}
		>
			<Card className="bg-[var(--background-secondary)] border-none h-full">
				<CardContent className="p-6 flex flex-col items-center text-center">
					<div className="h-16 w-16 rounded-full bg-[var(--background-tertiary)] flex items-center justify-center mb-4">
						{icon}
					</div>
					<h3 className="text-lg font-medium mb-2">{title}</h3>
					<p className="text-sm text-gray-400">{description}</p>
				</CardContent>
			</Card>
		</motion.div>
	);
}

export default CategoryCard;
