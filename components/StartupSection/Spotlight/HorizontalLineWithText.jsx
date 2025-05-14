export default function HorizontalLineWithText() {
	return (
		<div className="text-center text-gray-500 mt-8 mb-12 md:mb-8 flex items-center">
			<span className="flex-grow h-[0.5px] bg-white/20"></span>
			<span className="mx-3 whitespace-nowrap">End of products</span>
			<span className="flex-grow h-[0.5px] bg-white/20"></span>
		</div>
	);
}
