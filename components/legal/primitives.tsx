import type { ReactNode } from "react";

export function Section({
	heading,
	children,
	id,
}: {
	heading?: string;
	children: ReactNode;
	id?: string;
}) {
	return (
		<section id={id} className="mb-12 scroll-mt-24">
			{heading && (
				<h2 className="text-2xl font-semibold mb-4 leading-snug">{heading}</h2>
			)}
			{children}
		</section>
	);
}

export function H3({ children }: { children: ReactNode }) {
	return (
		<h3 className="text-lg font-medium mb-3 leading-normal">{children}</h3>
	);
}

export function P({ children }: { children: ReactNode }) {
	return <p className="mb-4 leading-relaxed">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
	return <ul className="list-disc pl-6 mb-4">{children}</ul>;
}

export function LI({ children }: { children: ReactNode }) {
	return <li className="mb-1 leading-relaxed">{children}</li>;
}

export function ContactCard({ children }: { children: ReactNode }) {
	return (
		<div className="bg-muted rounded-lg p-6 flex flex-col gap-2">
			{children}
		</div>
	);
}

export function ContactLine({ children }: { children: ReactNode }) {
	return <p className="text-muted-foreground">{children}</p>;
}
