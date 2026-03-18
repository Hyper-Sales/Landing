import { cn } from "@/lib/utils";

interface SectionDescriptionProps {
	children: React.ReactNode;
	className?: string;
}

export function SectionDescription({
	children,
	className,
}: SectionDescriptionProps) {
	return (
		<p
			className={cn(
				"text-xl sm:text-xl md:text-2xl text-center font-sans font-normal text-stone-500/80 max-w-3xl",
				className,
			)}
		>
			{children}
		</p>
	);
}
