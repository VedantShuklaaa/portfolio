import { PROJECTS_URL } from "@/lib/site";

export type NavItem = {
	label: string;
	href: string;
	external?: boolean;
	newTab?: boolean;
	mono?: boolean;
};

const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL;

export const navItems: NavItem[] = [
	{ label: "Home", href: "/" },
	{ label: "Writings", href: "/writings" },
	{ label: "Projects", href: PROJECTS_URL, external: true },
	{ label: "Resume", href: "/resume"},
	...(resumeUrl
		? [{ label: "Resume", href: resumeUrl, external: true, newTab: true, mono: true }]
		: []),
];