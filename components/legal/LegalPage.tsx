import Link from "next/link";
import type { ReactNode } from "react";

interface LegalPageProps {
	title: string;
	date: string;
	children: ReactNode;
}

export function LegalPage({ title, date, children }: LegalPageProps) {
	return (
		<div className="min-h-screen bg-background">
			<div className="mx-auto max-w-4xl px-6 py-16">
				<div className="mb-8">
					<Link
						href="/"
						className="inline-flex items-center text-sm text-primary transition-colors hover:text-primary/80 mb-4"
					>
						← Back to Home
					</Link>
					<h1 className="text-4xl font-bold tracking-tight leading-tight">
						{title}
					</h1>
					<p className="text-muted-foreground mt-2">Last updated: {date}</p>
				</div>

				<div className="max-w-none text-foreground leading-relaxed">
					<div className="flex flex-col gap-8">{children}</div>
				</div>
			</div>
		</div>
	);
}
