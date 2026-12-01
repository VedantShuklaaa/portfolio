import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Resume — Vedant Kumar Shukla",
};

const PDF_PATH = "/resume.pdf";

export default function ResumePage() {
	return (
		<main className="mx-auto w-full max-w-[640px] px-5 pt-10">
			<header className="mb-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
				<Link
					href="/"
					className="justify-self-start text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
				>
					← Back
				</Link>

				<h1 className="justify-self-center font-heading text-2xl font-medium tracking-tight">
					Resume
				</h1>

				<a
					href={PDF_PATH}
					download="Vedant-Kumar-Shukla-Resume.pdf"
					className="justify-self-end rounded-lg bg-muted px-4 py-2 text-sm text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
				>
					Download
				</a>
			</header>

			<div className="overflow-hidden rounded-lg border border-border">
				<iframe
					src={`${PDF_PATH}#toolbar=0&navpanes=0&view=FitH`}
					title="Resume"
					className="block h-[calc(100dvh-250px)] min-h-[500px] w-full"
				/>
			</div>

			<p className="mt-4 text-center font-mono text-xs text-muted-foreground">
				<a
					href={PDF_PATH}
					target="_blank"
					rel="noopener noreferrer"
					className="underline underline-offset-2 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
				>
					Open the resume in a new tab
				</a>
			</p>
		</main>
	);
}
