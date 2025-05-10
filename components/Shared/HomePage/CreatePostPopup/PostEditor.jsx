"use client";

import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Mention from "@tiptap/extension-mention";
import Image from "@tiptap/extension-image";
import Document from "@tiptap/extension-document";
import Paragraph from "@tiptap/extension-paragraph";
import Text from "@tiptap/extension-text";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import EditorToolbar from "./EditorToolbar";

/**
 * Enhanced post editor with modern toolbar
 */
const PostEditor = ({
	onUpdate,
	suggestionConfig,
	initialContent = "",
	suggestions = [],
	isInvestor = false,
}) => {
	const editor = useEditor({
		extensions: [
			StarterKit, // This includes Document, Paragraph, and Text
			Placeholder.configure({
				placeholder: "What's on your mind?",
			}),
			Link.configure({
				openOnClick: false,
				HTMLAttributes: {
					class: "text-blue-400 underline",
				},
			}),
			Image.configure({
				inline: true,
				allowBase64: true,
			}),
			Underline,
			TextAlign.configure({
				types: ["heading", "paragraph"],
			}),
			TextStyle,
			Color,
			Mention.configure({
				HTMLAttributes: {
					class: `mention ${isInvestor ? "text-lime-500" : "text-orange-500"}`,
				},
				suggestion: suggestionConfig,
			}),
		],
		content: initialContent,
		onUpdate,
		immediatelyRender: false, // Prevent SSR hydration issues
	});

	// Update editor when isInvestor changes
	useEffect(() => {
		if (editor) {
			const mentionExtension = editor.extensionManager.extensions.find(
				(ext) => ext.name === "mention"
			);
			if (
				mentionExtension &&
				mentionExtension.options &&
				mentionExtension.options.HTMLAttributes
			) {
				mentionExtension.options.HTMLAttributes.class = `mention ${
					isInvestor ? "text-lime-500" : "text-orange-500"
				}`;
			}
		}
	}, [isInvestor, editor]);

	return (
		<div className="rounded-md overflow-hidden bg-[#121212]">
			{editor && <EditorToolbar editor={editor} isInvestor={isInvestor} />}

			<div className="p-4 min-h-[200px] max-h-[400px] overflow-y-auto">
				<EditorContent
					editor={editor}
					className="prose prose-sm max-w-none text-white prose-invert"
				/>
			</div>

			{suggestions.length > 0 && (
				<div className="bg-[#1e1e1e] rounded-lg shadow-lg p-2 max-h-32 overflow-y-auto border border-white/10">
					{suggestions.map((user) => (
						<div
							key={user.id}
							className="px-2 py-1 hover:bg-white/5 cursor-pointer rounded flex items-center gap-2"
							onClick={() => {
								// Insert mention in editor
								// Implementation would go here
							}}
						>
							<span>
								{user.firstName} {user.lastName}
							</span>
							<span className="text-gray-400 text-xs">@{user.username}</span>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default PostEditor;
