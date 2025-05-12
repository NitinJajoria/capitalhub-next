"use client";

import Image from "next/image";
import { ReactRenderer } from "@tiptap/react";
import tippy from "tippy.js";
import "tippy.js/dist/tippy.css";

// This component displays the suggestion list UI
const MentionList = ({ items, command }) => {
	return (
		<div className="bg-white rounded-lg shadow-lg p-2 max-h-60 overflow-y-auto">
			{items.length === 0 && (
				<div className="px-2 py-1 text-gray-500">No results</div>
			)}

			{items.map((item, index) => (
				<div
					key={index}
					className="px-2 py-1 hover:bg-gray-100 cursor-pointer rounded flex items-center gap-2"
					onClick={() => command({ id: item.id, label: item.username })}
				>
					{item.profilePicture && (
						<Image
							src={item.profilePicture}
							alt={item.username}
							width={24}
							height={24}
							className="w-6 h-6 rounded-full"
						/>
					)}
					<div>
						<div className="font-medium">
							{item.firstName} {item.lastName}
						</div>
						<div className="text-gray-500 text-xs">@{item.username}</div>
					</div>
				</div>
			))}
		</div>
	);
};

// Utility for debouncing API calls
const debounce = (fn, delay) => {
	let timeoutId;
	return (...args) => {
		clearTimeout(timeoutId);
		timeoutId = setTimeout(() => fn(...args), delay);
	};
};

// The main suggestion configuration object for TipTap's mention plugin
export const suggestion = {
	items: async ({ query }) => {
		// Don't search until at least 2 characters are typed
		if (query.length < 2) return [];

		try {
			// In a real implementation, this would be an API call
			// This is a simulated API response with dummy data
			// Replace this with your actual API endpoint
			const response = await fetch(`/api/users/search?query=${query}`);

			if (!response.ok) {
				throw new Error("Failed to fetch users");
			}

			// Simulated response data
			// const data = await response.json();
			// return data.users;

			// Dummy data for demonstration
			return [
				{
					id: "1",
					username: "johndoe",
					firstName: "John",
					lastName: "Doe",
					profilePicture: null,
				},
				{
					id: "2",
					username: "janedoe",
					firstName: "Jane",
					lastName: "Doe",
					profilePicture: null,
				},
				{
					id: "3",
					username: "robertsmith",
					firstName: "Robert",
					lastName: "Smith",
					profilePicture: null,
				},
			].filter((item) => {
				// Case-insensitive search on name and username
				const fullName = `${item.firstName} ${item.lastName}`.toLowerCase();
				const username = item.username.toLowerCase();
				const searchQuery = query.toLowerCase();

				return fullName.includes(searchQuery) || username.includes(searchQuery);
			});
		} catch (error) {
			console.error("Error fetching mention suggestions:", error);
			return [];
		}
	},

	// Debounce searches to avoid excessive API calls while typing
	char: "@",

	// Use a debounced version to avoid making too many API calls
	allowSpaces: true,

	// Determine how the matched item will be rendered in the editor
	render: () => {
		let component;
		let popup;

		return {
			onStart: (props) => {
				component = new ReactRenderer(MentionList, {
					props,
					editor: props.editor,
				});

				// Create and position the popup using tippy.js
				popup = tippy("body", {
					getReferenceClientRect: props.clientRect,
					appendTo: () => document.body,
					content: component.element,
					showOnCreate: true,
					interactive: true,
					trigger: "manual",
					placement: "bottom-start",
				});
			},

			onUpdate(props) {
				component.updateProps(props);

				popup[0].setProps({
					getReferenceClientRect: props.clientRect,
				});
			},

			onKeyDown(props) {
				if (props.event.key === "Escape") {
					popup[0].hide();
					return true;
				}

				// Handle navigation within the dropdown
				return component.ref?.onKeyDown(props);
			},

			onExit() {
				popup[0].destroy();
				component.destroy();
			},
		};
	},
};

export default suggestion;
