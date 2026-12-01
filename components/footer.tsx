import Link from "next/link";
import { cacheLife } from "next/cache";

import { PROJECTS_URL, SITE_NAME } from "@/lib/site";

const LINKS = [
	{ label: "Home", href: "/" },
	{ label: "Writings", href: "/writings" },
	{ label: "Projects", href: PROJECTS_URL, external: true },
	{ label: "Resume", href: "/resume" },
];

export async function Footer() {
	"use cache";
	cacheLife("days");

	const year = new Date().getFullYear();

	return (
		<footer className="mx-auto w-full max-w-full px-5 pt-15">
			<div className="flex min-h-8 flex-col justify-center gap-2 border-t py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
				<p className="leading-none">
					© {year} {SITE_NAME}
				</p>

				<nav aria-label="Footer">
					<ul className="flex items-center gap-4 leading-none">
						{LINKS.map(({ label, href, external }) => (
							<li key={href}>
								{external ? (
									<a
										href={href}
										className="rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
									>
										{label}
									</a>
								) : (
									<Link
										href={href}
										className="rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
									>
										{label}
									</Link>
								)}
							</li>
						))}
					</ul>
				</nav>
			</div>
		</footer>
	);
}