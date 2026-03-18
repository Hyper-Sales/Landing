import type { ReactNode } from "react";

interface LegalSectionProps {
	heading?: string;
	children: ReactNode;
}

export function LegalSection({ heading, children }: LegalSectionProps) {
	return (
		<section>
			{heading && (
				<h2 className="text-2xl font-semibold mb-4 leading-snug">{heading}</h2>
			)}
			{children}
		</section>
	);
}
