import { Phone, Mail, MapPin, Twitter, Instagram } from "lucide-react";

const contactInfo = [
	{
		icon: <Phone size={20} />,
		text: "+1012 3456 789",
		href: "tel:+10123456789",
	},
	{
		icon: <Mail size={20} />,
		text: "demo@gmail.com",
		href: "mailto:demo@gmail.com",
	},
	{
		icon: <MapPin size={20} />,
		text: "132 Dartmouth Street Boston, Massachusetts 02156 United States",
		href: "https://maps.google.com/?q=132+Dartmouth+Street+Boston+Massachusetts+02156",
	},
];

const socialLinks = [
	{
		icon: <Twitter size={20} />,
		href: "https://twitter.com/",
	},
	{
		icon: <Instagram size={20} />,
		href: "https://www.instagram.com/",
	},
];

export { contactInfo, socialLinks };
