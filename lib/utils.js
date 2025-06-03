import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

export function formatDate(dateString, format = "default") {
	if (!dateString) return "";

	const date = new Date(dateString);

	if (format === "year") {
		return date.getFullYear().toString();
	}

	if (format === "month-year") {
		return date.toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
		});
	}

	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

export function formatConnectionCount(count) {
	if (count >= 1000000) {
		return `${(count / 1000000).toFixed(1)}M`;
	} else if (count >= 1000) {
		return `${(count / 1000).toFixed(1)}K`;
	}
	return count.toString();
}

export function formatCurrency(amount, currency = "₹") {
	if (!amount) return "N/A";

	const num = Number.parseFloat(amount);
	if (isNaN(num)) return amount;

	if (num >= 10000000) {
		// 1 crore
		return `${currency}${(num / 10000000).toFixed(1)}Cr`;
	} else if (num >= 100000) {
		// 1 lakh
		return `${currency}${(num / 100000).toFixed(1)}L`;
	} else if (num >= 1000) {
		return `${currency}${(num / 1000).toFixed(1)}K`;
	}

	return `${currency}${num.toLocaleString()}`;
}

export function limitWords(text, wordLimit) {
	if (!text) return "";

	const words = text.split(" ");
	if (words.length <= wordLimit) return text;

	return words.slice(0, wordLimit).join(" ") + "...";
}

export function getInitials(firstName, lastName) {
	return `${firstName?.charAt(0) || ""}${
		lastName?.charAt(0) || ""
	}`.toUpperCase();
}

export function generateProfileUrl(username, type = "public") {
	if (typeof window === "undefined") return "";

	const baseUrl = window.location.origin;
	return `${baseUrl}/profile/${type}/${username}`;
}

export function debounce(func, wait) {
	let timeout;
	return function executedFunction(...args) {
		const later = () => {
			clearTimeout(timeout);
			func(...args);
		};
		clearTimeout(timeout);
		timeout = setTimeout(later, wait);
	};
}

export function throttle(func, limit) {
	let inThrottle;
	return function () {
		const args = arguments;

		if (!inThrottle) {
			func.apply(this, args);
			inThrottle = true;
			setTimeout(() => (inThrottle = false), limit);
		}
	};
}

export function isValidEmail(email) {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

export function isValidUrl(url) {
	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
}

export function truncateText(text, maxLength) {
	if (!text || text.length <= maxLength) return text;
	return text.substring(0, maxLength) + "...";
}

export function capitalizeFirst(str) {
	if (!str) return "";
	return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function slugify(text) {
	return text
		.toString()
		.toLowerCase()
		.replace(/\s+/g, "-")
		.replace(/[^\w-]+/g, "")
		.replace(/--+/g, "-")
		.replace(/^-+/, "")
		.replace(/-+$/, "");
}
