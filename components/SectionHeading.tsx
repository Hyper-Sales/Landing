import { cn } from "@/lib/utils";

interface SectionHeadingProps {
	children: React.ReactNode;
	className?: string;
}

export function SectionHeading({ children, className }: SectionHeadingProps) {
	return (
		<h2
			className={cn(
				"text-5xl sm:text-4xl md:text-5xl lg:text-6xl leading-none md:leading-tight font-medium tracking-tight text-center",
				className,
			)}
		>
			{children}
		</h2>
	);
}
