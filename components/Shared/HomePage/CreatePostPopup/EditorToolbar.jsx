"use client";
import {
	Bold,
	Italic,
	Underline,
	Strikethrough,
	List,
	ListOrdered,
	Link,
	Quote,
	Code,
	AlignLeft,
	AlignCenter,
	AlignRight,
	Type,
	Palette,
	X,
	ChevronsDown,
} from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

const EditorToolbar = ({ editor, isInvestor = false }) => {
	if (!editor) return null;

	const themeColor = isInvestor ? "lime" : "orange";

	// Heading options for dropdown
	const headingOptions = [
		{
			label: "Normal",
			onClick: () => editor.chain().focus().setParagraph().run(),
		},
		{
			label: "Heading 1",
			onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
		},
		{
			label: "Heading 2",
			onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
		},
		{
			label: "Heading 3",
			onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
		},
	];

	// Color options for dropdown
	const colorOptions = [
		{
			label: "Default",
			color: "text-white",
			onClick: () => editor.chain().focus().unsetColor().run(),
		},
		{
			label: "Gray",
			color: "text-gray-400",
			onClick: () => editor.chain().focus().setColor("#9ca3af").run(),
		},
		{
			label: "Red",
			color: "text-red-500",
			onClick: () => editor.chain().focus().setColor("#ef4444").run(),
		},
		{
			label: "Orange",
			color: "text-orange-500",
			onClick: () => editor.chain().focus().setColor("#f97316").run(),
		},
		{
			label: "Green",
			color: "text-green-500",
			onClick: () => editor.chain().focus().setColor("#22c55e").run(),
		},
		{
			label: "Blue",
			color: "text-blue-500",
			onClick: () => editor.chain().focus().setColor("#3b82f6").run(),
		},
		{
			label: "Purple",
			color: "text-purple-500",
			onClick: () => editor.chain().focus().setColor("#a855f7").run(),
		},
	];

	// Active state helper
	const isActive = (type, options = {}) => {
		return editor.isActive(type, options);
	};

	return (
		<TooltipProvider>
			<div className="flex flex-wrap items-center gap-0.5 justify-between p-1 border-b border-white/20 mb-2 overflow-x-auto">
				{/* Text style dropdown */}
				<DropdownMenu>
					<Tooltip>
						<TooltipTrigger asChild>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									size="sm"
									className="h-8 px-2 text-sm gap-1 hover:bg-white/5"
								>
									<Type className="h-4 w-4" />
									<span>
										{isActive("heading", { level: 1 })
											? "Heading 1"
											: isActive("heading", { level: 2 })
											? "Heading 2"
											: isActive("heading", { level: 3 })
											? "Heading 3"
											: "Normal"}
									</span>
									<ChevronsDown className="h-3 w-3 opacity-50" />
								</Button>
							</DropdownMenuTrigger>
						</TooltipTrigger>
						<TooltipContent side="top">Text style</TooltipContent>
					</Tooltip>
					<DropdownMenuContent className="bg-[#1e1e1e] border-white/10">
						{headingOptions.map((option, index) => (
							<DropdownMenuItem
								key={index}
								onClick={option.onClick}
								className={`${
									isActive("heading", { level: index })
										? `text-${themeColor}-500`
										: ""
								} hover:bg-white/5`}
							>
								{option.label}
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>

				<div className="h-6 w-px bg-white/10 mx-1"></div>

				{/* Basic formatting */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("bold") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleBold().run()}
						>
							<Bold className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Bold</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("italic") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleItalic().run()}
						>
							<Italic className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Italic</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("underline") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleUnderline().run()}
						>
							<Underline className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Underline</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("strike") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleStrike().run()}
						>
							<Strikethrough className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Strikethrough</TooltipContent>
				</Tooltip>

				<div className="h-6 w-px bg-white/10 mx-1"></div>

				{/* Lists */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("bulletList") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleBulletList().run()}
						>
							<List className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Bullet list</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("orderedList") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleOrderedList().run()}
						>
							<ListOrdered className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Numbered list</TooltipContent>
				</Tooltip>

				<div className="h-6 w-px bg-white/10 mx-1"></div>

				{/* Link */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("link") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => {
								const url = window.prompt("URL:");
								if (url) {
									editor.chain().focus().setLink({ href: url }).run();
								} else if (isActive("link")) {
									editor.chain().focus().unsetLink().run();
								}
							}}
						>
							<Link className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Link</TooltipContent>
				</Tooltip>

				{/* Quote */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("blockquote") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleBlockquote().run()}
						>
							<Quote className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Quote</TooltipContent>
				</Tooltip>

				{/* Code */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive("codeBlock") ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().toggleCodeBlock().run()}
						>
							<Code className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Code block</TooltipContent>
				</Tooltip>

				<div className="h-6 w-px bg-white/10 mx-1"></div>

				{/* Text color */}
				<DropdownMenu>
					<Tooltip>
						<TooltipTrigger asChild>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									size="icon"
									className="h-8 w-8 hover:bg-white/5"
								>
									<Palette className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
						</TooltipTrigger>
						<TooltipContent side="top">Text color</TooltipContent>
					</Tooltip>
					<DropdownMenuContent className="bg-[#1e1e1e] border-white/10">
						{colorOptions.map((option, index) => (
							<DropdownMenuItem
								key={index}
								onClick={option.onClick}
								className={`flex items-center gap-2 hover:bg-white/5`}
							>
								<div className={`w-4 h-4 rounded-full ${option.color}`}>
									<div className="w-full h-full rounded-full border border-white/20"></div>
								</div>
								<span className={option.color}>{option.label}</span>
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>

				{/* Text alignment */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive({ textAlign: "left" }) ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().setTextAlign("left").run()}
						>
							<AlignLeft className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Align left</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive({ textAlign: "center" })
									? `text-${themeColor}-500`
									: ""
							} hover:bg-white/5`}
							onClick={() =>
								editor.chain().focus().setTextAlign("center").run()
							}
						>
							<AlignCenter className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Align center</TooltipContent>
				</Tooltip>

				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className={`h-8 w-8 ${
								isActive({ textAlign: "right" }) ? `text-${themeColor}-500` : ""
							} hover:bg-white/5`}
							onClick={() => editor.chain().focus().setTextAlign("right").run()}
						>
							<AlignRight className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Align right</TooltipContent>
				</Tooltip>

				<div className="h-6 w-px bg-white/10 mx-1"></div>

				{/* Clear formatting */}
				<Tooltip>
					<TooltipTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className="h-8 w-8 hover:bg-white/5"
							onClick={() =>
								editor.chain().focus().clearNodes().unsetAllMarks().run()
							}
						>
							<X className="h-4 w-4" />
						</Button>
					</TooltipTrigger>
					<TooltipContent side="top">Clear formatting</TooltipContent>
				</Tooltip>
			</div>
		</TooltipProvider>
	);
};

export default EditorToolbar;
